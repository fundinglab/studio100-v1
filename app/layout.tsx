import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets:["latin"], weight:["400","500","600","700","800"], variable:"--font-jakarta" });
const poppins = Poppins({ subsets:["latin"], weight:["300","400","500","600","700"], variable:"--font-poppins" });

export const metadata: Metadata = {
  title: "Studio 100 — Webdesign & Online Marketing Agentur",
  description: "Studio 100 entwickelt Webseiten und digitale Systeme für mehr Sichtbarkeit, Anfragen und passende Bewerbungen.",
};

export default function RootLayout({ children }:{children:React.ReactNode}) {
  return (
    <html lang="de" className={`${jakarta.variable} ${poppins.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}
