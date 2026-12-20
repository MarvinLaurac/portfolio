import type { Metadata } from "next";
import "./globals.css";

const title = "Marvin Laurac — Le monde de demain";
const description =
  "Je crée des outils d’intelligence artificielle et je raconte en vidéo comment ils transforment notre façon de travailler.";

export const metadata: Metadata = {
  metadataBase: new URL("https://marvinlaurac.com"),
  title,
  description,
  icons: { icon: { url: "/ml.svg", type: "image/svg+xml", sizes: "any" }, apple: "/icon.png" },
  openGraph: { type: "website", locale: "fr_FR", siteName: "Marvin Laurac", title, description },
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
