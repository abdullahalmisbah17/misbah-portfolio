import Navbar from "@/components/portfolio/navbar";
import Footer from "@/components/portfolio/footer";
import CustomCursor from "@/components/portfolio/custom-cursor";
import FloatingWhatsApp from "@/components/portfolio/floating-whatsapp";
import FooterScrollButton from "@/components/portfolio/footer-scroll-button";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <CustomCursor />
      <Navbar />

      {children}

      <Footer />
      <FooterScrollButton />
      <FloatingWhatsApp />
    </>
  );
}
