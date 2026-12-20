"""Prépare le moteur français local. Lancer python3 scripts/prepare-dictation.py avant le démarrage."""
import base64
import hashlib
import re
import shutil
import sys
import tarfile
import tempfile
import urllib.request
import zipfile
from pathlib import Path

root = Path(__file__).resolve().parents[1]
output = root / "public" / "dictee"


def fetch(directory, url, expected):
    dest = directory / url.rsplit("/", 1)[-1]
    if not dest.exists():
        urllib.request.urlretrieve(url, dest)
    if hashlib.sha256(dest.read_bytes()).hexdigest() != expected:
        raise ValueError(f"{dest.name} ne correspond pas à la version attendue.")
    return dest


def prepare(directory):
    player = fetch(directory, "https://registry.npmjs.org/vosk-browser/-/vosk-browser-0.0.8.tgz",
                   "fd16fc7e64c935d7a79cf07c8f67d84232b6485376a59144af8a234979a9a4b4")
    model = fetch(directory, "https://alphacephei.com/vosk/models/vosk-model-small-fr-0.22.zip",
                  "cabf6180e177eb9b3a9a9d43a437bd5e549f3a7d09525e5d69a3fed787be12ad")
    output.mkdir(exist_ok=True)
    # Le paquet distribue son Web Worker en base64. Le servir depuis la même origine.
    with tarfile.open(player) as package:
        script = package.extractfile("package/dist/vosk.js").read()
        worker = base64.b64decode(max(re.findall(rb"[A-Za-z0-9+/=]{2000,}", script), key=len), validate=True)
        if b"new RecognizerWorker()" not in worker:
            raise ValueError("Format du lecteur Vosk inconnu.")
        # Le modèle vit en mémoire dans le Worker. Éviter la copie supplémentaire dans IndexedDB.
        worker = worker.replace(b"this.Vosk.FS.mount(this.Vosk.IDBFS, {}, storagePath);", b"")
        for flag in (b"true", b"false"):
            worker = worker.replace(b"return this.Vosk.syncFilesystem(" + flag + b");", b"return;")
        (output / "vosk-0.0.8.js").write_bytes(b"// vosk-browser 0.0.8, adapted for in-memory use. See NOTICE.txt.\n"+worker)
    with zipfile.ZipFile(model) as src, tarfile.open(output / "fr-0.22.tar.gz", "w:gz", format=tarfile.USTAR_FORMAT) as dst:
        for item in src.infolist():
            path = Path(item.filename).relative_to("vosk-model-small-fr-0.22")
            if ".." in path.parts or not path.parts:
                continue
            info = tarfile.TarInfo("model/" + path.as_posix())
            info.mtime = 1643068800
            if item.is_dir():
                info.type = tarfile.DIRTYPE
                info.mode = 0o755
                dst.addfile(info)
                continue
            info.size = item.file_size
            with src.open(item) as data:
                dst.addfile(info, data)
    shutil.copyfile(root / "node_modules/typescript/LICENSE.txt", output / "LICENSE.txt")
    (output / "NOTICE.txt").write_text(
        "vosk-browser 0.0.8, Ciaran O'Reilly, Apache-2.0. Worker extracted from dist/vosk.js, IndexedDB cache disabled.\n"
        "https://github.com/ccoreilly/vosk-browser\n"
        "Vosk small French 0.22, Alpha Cephei, Apache-2.0. Repacked as a tar archive.\n"
        "https://alphacephei.com/vosk/models\n"
    )


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        prepare(Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tmp))
