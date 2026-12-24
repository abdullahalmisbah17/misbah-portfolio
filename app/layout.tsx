import type { Metadata } from "next";
import "./globals.css";
import FloatingWhatsApp from "@/components/portfolio/floating-whatsapp";
import { LanguageProvider } from "@/components/portfolio/language-provider";
import Navbar from "@/components/portfolio/navbar";
import Footer from "@/components/portfolio/footer";
import CustomCursor from "@/components/portfolio/custom-cursor";
import FooterScrollButton from "@/components/portfolio/footer-scroll-button";
export const metadata: Metadata = {
  title: "Abdullah Al Misbah | Full Stack Web Developer",
  description:
    "Abdullah Al Misbah is a Full Stack Web Developer building modern and responsive web applications.",
  keywords: [
    "Abdullah Al Misbah",
    "Full Stack Web Developer",
    "Next.js Developer",
    "React Developer",
    "Web Developer Bangladesh",
  ],
  authors: [{ name: "Abdullah Al Misbah" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <CustomCursor />
          <Navbar />
          {children}
          <Footer />

          <FooterScrollButton />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
