import type { Metadata } from "next";
import { Oxygen, Grape_Nuts } from "next/font/google";
import "./globals.css";
import { esquelaConfig } from "@/config/esquela.config";

const oxygen = Oxygen({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "700"],
  display: "swap",
});

const grapeNuts = Grape_Nuts({
  subsets: ["latin"],
  variable: "--font-script",
  weight: "400",
  display: "swap",
});

const description = `Acompáñanos a celebrar la vida de ${esquelaConfig.nombreCompleto}. ${esquelaConfig.misa.fechaTexto} · ${esquelaConfig.misa.horaTexto}.`;
const metadataBase = new URL(
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"
);

export const metadata: Metadata = {
  metadataBase,
  title: `En memoria de ${esquelaConfig.nombreCompleto}`,
  description,
  openGraph: {
    title: `Celebrando la vida de ${esquelaConfig.nombreCompleto}`,
    description,
    type: "website",
    locale: "es_CO",
    images: [
      {
        url: "/whatsapp-preview.jpeg",
        alt: `Esquela en memoria de ${esquelaConfig.nombreCompleto}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Celebrando la vida de ${esquelaConfig.nombreCompleto}`,
    description,
    images: ["/whatsapp-preview.jpeg"],
  },
  other: {
    "theme-color": "#E6ECDB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${oxygen.variable} ${grapeNuts.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
