import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: "Portfolio of Dimple Verma, a UI/UX designer who simplifies complex problems into clear, user-friendly products: mobile apps, dashboards and websites.",
  openGraph: { title: `${site.name} | ${site.title}`, description: "UI/UX design portfolio: SocioHood, Doggotel, Wizyards and more.", type: "website", images: [site.heroPhoto] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
