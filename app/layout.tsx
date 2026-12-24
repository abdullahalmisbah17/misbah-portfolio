import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/portfolio/language-provider";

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
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
