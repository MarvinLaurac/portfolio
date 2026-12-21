import type { Metadata } from "next";
import "./globals.css";

const title = "Marvin Laurac | Le monde de demain";
const description =
  "Je crée des outils d’intelligence artificielle et d’analyse de données pour aider les équipes à comprendre leurs résultats et à comparer des scénarios.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.marvinlaurac.com"),
  alternates: { canonical: "/" },
  title,
  description,
  icons: { icon: { url: "/ml.svg", type: "image/svg+xml", sizes: "any" }, apple: "/icon.png" },
  openGraph: { type: "website", url: "/", locale: "fr_FR", siteName: "Marvin Laurac", title, description },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
