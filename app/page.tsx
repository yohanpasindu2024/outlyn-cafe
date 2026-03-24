import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuSection from "@/components/MenuSection";
import VideoGallery from "@/components/VideoGallery";
import WhatsAppCheckout from "@/components/WhatsAppCheckout";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <Hero />
      <MenuSection />
      <VideoGallery />
      <WhatsAppCheckout />
      <Footer />
    </main>
  );
}
