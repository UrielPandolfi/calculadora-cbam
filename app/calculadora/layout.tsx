import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coldwell Banker | Tu siguiente nivel",
  description: "Descubre el potencial de convertir tu agencia inmobiliaria en una franquicia Coldwell Banker. Cuatro preguntas, un ejercicio a tu medida.",
  icons: {
    icon: "/favicon-published.png",
    shortcut: "/favicon-published.png",
  },
};

export default function CalculadoraLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
