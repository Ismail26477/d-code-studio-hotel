import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import RoomsSection from "@/components/RoomsSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GallerySection from "@/components/GallerySection";
import BookingSection from "@/components/BookingSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <main className="overflow-hidden">
        <Header />
        <HeroSection />
        <RoomsSection />
        <AmenitiesSection />
        <TestimonialsSection />
        <GallerySection />
        <BookingSection />
        <AboutSection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
