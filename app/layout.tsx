import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mostra-tech-design.vercel.app"),
  title: "Mostra Tech Design 2026.2 | CESAR School",
  description:
    "Conheça os projetos desenvolvidos pelos estudantes de Graduação da CESAR School na Mostra Tech Design 2026.2.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mostra Tech Design 2026.2 | CESAR School",
    description:
      "Projetos de inovação, arte, tecnologia e cultura desenvolvidos pelos estudantes da CESAR School. 12 de dezembro, das 13h às 17h, no Prédio Brum.",
    url: "/",
    siteName: "Mostra Tech Design",
    locale: "pt_BR",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mostra Tech Design 2026.2 | CESAR School",
    description:
      "Projetos de inovação, arte, tecnologia e cultura desenvolvidos pelos estudantes da CESAR School.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
