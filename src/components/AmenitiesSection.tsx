import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, Utensils, Dumbbell, Car, Wifi, Clock, Shield, HeartHandshake } from "lucide-react";
import spaImage from "@/assets/spa.jpg";
import restaurantImage from "@/assets/restaurant.jpg";
import ScrollReveal from "./ScrollReveal";
import { useRef } from "react";

const amenities = [
  { icon: Sparkles, name: "Luxury Spa", description: "World-class treatments and relaxation" },
  { icon: Utensils, name: "Fine Dining", description: "Michelin-star culinary experiences" },
  { icon: Dumbbell, name: "Fitness Center", description: "State-of-the-art equipment 24/7" },
  { icon: Car, name: "Valet Parking", description: "Complimentary for all guests" },
  { icon: Wifi, name: "High-Speed WiFi", description: "Seamless connectivity throughout" },
  { icon: Clock, name: "24/7 Concierge", description: "Personalized assistance anytime" },
  { icon: Shield, name: "Premium Security", description: "Your safety is our priority" },
  { icon: HeartHandshake, name: "Butler Service", description: "Dedicated personal assistance" },
];

const ParallaxImage = ({ src, alt, title, description }: { src: string; alt: string; title: string; description: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <motion.div
      ref={ref}
      className="relative group overflow-hidden rounded-lg h-80"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-[120%] object-cover absolute top-0 left-0"
        style={{ y, scale }}
      />
      <motion.div 
        className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-8"
        initial={{ opacity: 0.8 }}
        whileHover={{ opacity: 1 }}
      >
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-display text-3xl font-bold text-primary-foreground mb-2">
            {title}
          </h3>
          <p className="text-primary-foreground/80 font-body">
            {description}
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const AmenitiesSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="amenities" className="py-24 bg-secondary overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal variant="fadeUp">
          <div className="text-center mb-16">
            <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
              World-Class Facilities
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Hotel Amenities
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto text-lg">
              Indulge in our exceptional range of amenities designed to make your stay 
              truly memorable and effortlessly luxurious.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Amenities with Parallax */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <ScrollReveal variant="slideLeft">
            <ParallaxImage
              src={spaImage}
              alt="Luxury Spa"
              title="Serenity Spa"
              description="Rejuvenate your mind and body with our signature treatments"
            />
          </ScrollReveal>

          <ScrollReveal variant="slideRight">
            <ParallaxImage
              src={restaurantImage}
              alt="Fine Dining Restaurant"
              title="Le Grand Restaurant"
              description="Experience culinary excellence with our award-winning chefs"
            />
          </ScrollReveal>
        </div>

        {/* Amenities Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.name}
              variants={itemVariants}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-card p-6 rounded-lg text-center card-shadow hover:card-shadow-hover transition-all duration-300 group cursor-pointer"
            >
              <motion.div 
                className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <amenity.icon className="w-7 h-7 text-gold" />
              </motion.div>
              <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                {amenity.name}
              </h4>
              <p className="text-muted-foreground font-body text-sm">
                {amenity.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
