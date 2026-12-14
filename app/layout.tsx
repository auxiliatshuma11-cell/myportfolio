import type { Metadata } from "next";
import "./globals.css";
import GlitterBackground from "@/components/GlitterBackground";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Auxilia Tshuma | Portfolio",
    template: "%s | Auxilia Tshuma",
  },
  description:
    "Portfolio of Auxilia Tshuma: designer and full-stack software engineer with some knowledge of digital marketing.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-mono">
        <MotionProvider>
          <ScrollProgress />
          <GlitterBackground />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}