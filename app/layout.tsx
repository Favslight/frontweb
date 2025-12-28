import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bflexi | Buyer",
  description:
    "We are on a mission to create tools, experiences, and services that adapt to people’s needs—helping them stay productive, connected, and inspired in an ever-changing world.",
  icons: {
    icon: "/logoo.svg",
  },
  openGraph: {
    title: "Bflexi | Buyer",
    description:
      "Bflexi is a platform that allows you to invest in a variety of projects and earn a return on your investment.",
    url: "https://main.d1zcj67kn5bibs.amplifyapp.com/",
    siteName: "Bflexi | Buyer",
    images: [
      {
        url: "/logo.svg",
        width: 1200,
        height: 630,
        alt: "Bflexi | Buyer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bflexi | Buyer",
    description:
      "Bflexi is a platform that allows you to invest in a variety of projects and earn a return on your investment.",
    images: ["/logoo.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
