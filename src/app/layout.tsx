import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Milton Terapia | Massoterapia e Bem-Estar",
  description:
    "Agende sua sessão de massagem relaxante, drenagem linfática e outros tratamentos terapêuticos. Cuide do seu corpo e mente com Milton Terapia.",
  keywords: ["massoterapia", "massagem relaxante", "drenagem linfática", "bem-estar", "São Paulo"],
  openGraph: {
    title: "Milton Terapia | Massoterapia e Bem-Estar",
    description: "Relaxe, renove, revitalize. Agende sua sessão de massagem.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={geist.variable}>
      <body className="antialiased font-[var(--font-geist-sans)]">
        {children}
      </body>
    </html>
  );
}
