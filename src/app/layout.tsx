import type { Metadata } from "next";
import { Anton, Geologica, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const geologica = Geologica({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-geologica",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-source-code-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vijay & Kavita — 25th Wedding Anniversary",
  description:
    "Celebrating 25 years of togetherness for Vijay & Kavita. Join us on Dec 28–29, 2026 in Bilaspur, Chhattisgarh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${geologica.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-accent selection:text-on-accent">
        {children}
      </body>
    </html>
  );
}
