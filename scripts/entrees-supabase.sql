-- Migration initiale pour le SQL Editor de la base du site (rôle postgres).
-- Après installation, activer le login ml_compteur avec un secret hors dépôt.
CREATE SCHEMA site_prive;
REVOKE ALL ON SCHEMA site_prive FROM PUBLIC, anon, authenticated;
CREATE ROLE ml_compteur NOLOGIN NOINHERIT CONNECTION LIMIT 4;
GRANT USAGE ON SCHEMA site_prive TO ml_compteur;

CREATE TABLE site_prive.entrees_pigment (
  jour date PRIMARY KEY CHECK (jour >= DATE '2026-12-21'),
  validations integer NOT NULL CHECK (validations > 0)
);
ALTER TABLE site_prive.entrees_pigment ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON site_prive.entrees_pigment FROM PUBLIC, anon, authenticated, ml_compteur;
COMMENT ON TABLE site_prive.entrees_pigment IS
  'Ouvertures de session réussies depuis le formulaire du site, par jour à Paris. Une même personne peut entrer plusieurs fois.';

-- Chaque appel transmet le total déjà validé dans le stockage privé du site.
-- En cas de doublon ou d’arrivée tardive, le total ne peut pas reculer.
CREATE FUNCTION site_prive.synchroniser_entrees(p_jour date, p_total integer)
RETURNS void
LANGUAGE plpgsql SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  aujourdhui date := (CURRENT_TIMESTAMP AT TIME ZONE 'Europe/Paris')::date;
BEGIN
  IF p_jour IS NULL OR p_total IS NULL OR p_total < 1 OR
     p_jour NOT BETWEEN aujourdhui - 29 AND aujourdhui THEN
    RAISE EXCEPTION 'Compteur ou date invalide';
  END IF;
  INSERT INTO site_prive.entrees_pigment AS cible (jour, validations)
  VALUES (p_jour, p_total)
  ON CONFLICT (jour) DO UPDATE SET validations = excluded.validations
  WHERE cible.validations < excluded.validations;
END;
$$;
REVOKE ALL ON FUNCTION site_prive.synchroniser_entrees(date, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION site_prive.synchroniser_entrees(date, integer) TO ml_compteur;

-- Conserver uniquement les trente derniers jours civils, même sans visite.
SELECT cron.schedule('ml-compteurs-30j', '0 22,23 * * *', $purge$
  DELETE FROM site_prive.entrees_pigment
  WHERE jour < (CURRENT_TIMESTAMP AT TIME ZONE 'Europe/Paris')::date - 29
$purge$);
