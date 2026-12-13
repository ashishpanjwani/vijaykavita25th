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

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Vijay & Kavita — 25th Wedding Anniversary",
  description:
    "Celebrating 25 years of togetherness for Vijay & Kavita. Join us on Dec 28–29, 2026 in Bilaspur, Chhattisgarh.",
  openGraph: {
    title: "Vijay & Kavita — 25th Wedding Anniversary",
    description:
      "25 Years of Togetherness · Join us for two nights of celebration on Dec 28–29, 2026 in Bilaspur.",
    type: "website",
    locale: "en_IN",
    siteName: "Vijay & Kavita 25th Anniversary",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vijay & Kavita — 25th Wedding Anniversary",
    description:
      "25 Years of Togetherness · Dec 28–29, 2026 · Bilaspur, Chhattisgarh.",
  },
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
