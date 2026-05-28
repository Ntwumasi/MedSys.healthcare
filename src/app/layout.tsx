import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MedSys — The Complete EMR Platform for Modern Clinics",
  description:
    "From patient check-in to final invoice — MedSys connects every department, every workflow, every data point. Built for clinics in Ghana and West Africa.",
  keywords: [
    "EMR",
    "Electronic Medical Records",
    "Ghana",
    "West Africa",
    "clinic management",
    "healthcare software",
    "patient management",
  ],
  openGraph: {
    title: "MedSys — The Complete EMR Platform for Modern Clinics",
    description:
      "From patient check-in to final invoice — MedSys connects every department, every workflow, every data point.",
    url: "https://medsys.healthcare",
    siteName: "MedSys",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MedSys — The Complete EMR Platform for Modern Clinics",
    description:
      "From patient check-in to final invoice — MedSys connects every department, every workflow, every data point.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
