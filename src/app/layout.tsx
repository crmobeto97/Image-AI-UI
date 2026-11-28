import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import QueryProvider from "./QueryProvider";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "IA Image",
  description: "Carga y procesamiento de imágenes con IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body className="min-h-screen flex flex-col">
        <QueryProvider>
          <Header />
          <main className="flex-grow px-4 pb-4">{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}
