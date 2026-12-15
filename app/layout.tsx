import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Poppins } from 'next/font/google';
<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
</style>
import "./globals.css";


const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});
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
      <body className={`${poppins.variable} ${body.variable}`}>{children}</body>
    </html> 
  );
}
