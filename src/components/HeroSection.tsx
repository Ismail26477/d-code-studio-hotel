import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-hotel.jpg";
import { useRef } from "react";

const HeroSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  return (
    <section ref={containerRef} id="home" className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Parallax Background Image */}
      <motion.div 
        className="absolute inset-0"
        style={{ y, scale }}
      >
        <img
          src={heroImage}
          alt="D-Code Luxury Hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
      </motion.div>

      {/* Content with fade on scroll */}
      <motion.div 
        className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex items-center gap-2 mb-6"
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
            >
              <Star className="w-5 h-5 text-gold fill-gold" />
            </motion.div>
          ))}
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-gold-light font-body text-sm md:text-base tracking-[0.3em] uppercase mb-4"
        >
          Welcome to Luxury
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-display text-4xl md:text-6xl lg:text-7xl xl:text-8xl text-primary-foreground font-bold tracking-wide mb-6 text-shadow-hero"
        >
          <motion.span
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            D-Code
          </motion.span>{" "}
          <motion.span
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
          >
            Hotel
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-primary-foreground/80 font-body text-lg md:text-xl max-w-2xl mb-10 leading-relaxed"
        >
          Experience unparalleled luxury and timeless elegance in the heart of the city. 
          Where every moment becomes an unforgettable memory.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button variant="hero" size="xl">
              Reserve Your Stay
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button variant="heroOutline" size="xl">
              Explore Rooms
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 2.2, duration: 0.6 },
            y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <a href="#rooms" className="flex flex-col items-center text-primary-foreground/60 hover:text-gold transition-colors">
            <span className="text-sm font-body tracking-widest uppercase mb-2">Scroll</span>
            <ChevronDown className="w-6 h-6" />
          </a>
        </motion.div>
      </motion.div>

      {/* Side Decorative Elements */}
      <motion.div 
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <div className="w-px h-20 bg-gold/40" />
        <span className="text-primary-foreground/60 text-xs tracking-[0.2em] uppercase rotate-180 [writing-mode:vertical-lr]">
          Est. 2024
        </span>
        <div className="w-px h-20 bg-gold/40" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
