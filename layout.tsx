import "./globals.css";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata = {
  title: "Lion Imports — Multimarcas",
  description: "Curadoria jovem e atemporal. Envio para todo o Brasil.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-neutral-50 text-neutral-900`}>
        {children}
      </body>
    </html>
  );
}