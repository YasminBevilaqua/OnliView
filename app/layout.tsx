import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Onliview | Segurança e tecnologia",
  description:
    "Soluções inteligentes em segurança, automação e conectividade para sua casa e empresa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
