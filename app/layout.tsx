import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "Vijaya Nainika Consulting Pvt. Ltd.",
  description:
    "Government, IT, media, and consultancy solutions for digital transformation."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} bg-brand-lightBg text-slate-900 antialiased dark:bg-brand-darkBg dark:text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
