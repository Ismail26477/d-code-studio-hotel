import { motion, useScroll, useTransform } from "framer-motion";
import heroImage from "@/assets/hero-hotel.jpg";
import roomSuite from "@/assets/room-suite.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import spaImage from "@/assets/spa.jpg";
import restaurantImage from "@/assets/restaurant.jpg";
import ScrollReveal from "./ScrollReveal";
import { useRef } from "react";

const galleryImages = [
  { src: heroImage, alt: "Hotel Exterior", span: "col-span-2 row-span-2" },
  { src: roomSuite, alt: "Presidential Suite", span: "col-span-1 row-span-1" },
  { src: restaurantImage, alt: "Fine Dining", span: "col-span-1 row-span-1" },
  { src: spaImage, alt: "Luxury Spa", span: "col-span-1 row-span-1" },
  { src: roomDeluxe, alt: "Deluxe Room", span: "col-span-1 row-span-1" },
];

const GalleryImage = ({ image, index }: { image: typeof galleryImages[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", index % 2 === 0 ? "10%" : "-10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative overflow-hidden rounded-lg group cursor-pointer ${image.span}`}
      whileHover={{ zIndex: 10 }}
    >
      <motion.div
        className="w-full h-full"
        style={{ y, scale }}
      >
        <motion.img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.7 }}
        />
      </motion.div>
      <motion.div 
        className="absolute inset-0 bg-primary/0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1, backgroundColor: "rgba(30, 41, 59, 0.5)" }}
        transition={{ duration: 0.3 }}
      >
        <motion.span 
          className="text-primary-foreground font-display text-xl font-semibold"
          initial={{ y: 20, opacity: 0 }}
          whileHover={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {image.alt}
        </motion.span>
      </motion.div>
    </motion.div>
  );
};

const GallerySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section ref={sectionRef} id="gallery" className="py-24 bg-background relative overflow-hidden">
      {/* Subtle background movement */}
      <motion.div 
        className="absolute inset-0 opacity-5"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--foreground)) 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }} />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="fadeUp">
          <div className="text-center mb-16">
            <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
              Visual Journey
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Gallery
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto text-lg">
              Take a glimpse into the world of D-Code Hotel, where every corner 
              tells a story of elegance and sophistication.
            </p>
          </div>
        </ScrollReveal>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <GalleryImage key={image.alt} image={image} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
