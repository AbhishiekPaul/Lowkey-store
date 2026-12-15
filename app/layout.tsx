import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";

import "./globals.css";

import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });


const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--display" });
const body = Jost({ subsets: ["latin"], variable: "--body" });

export const metadata: Metadata = {
  title: "Lowkey | Beauty & Health Care",
  description: "Quiet, effective skincare and wellness essentials.",
};
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" >
      <body className={`${poppins.className} ${body.variable}`}>{children}</body>
    </html> 
  );
}
