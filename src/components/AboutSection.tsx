import { motion, useScroll, useTransform } from "framer-motion";
import { Award, Heart, Leaf, Users } from "lucide-react";
import heroImage from "@/assets/hero-hotel.jpg";
import ScrollReveal from "./ScrollReveal";
import { useRef } from "react";

const values = [
  {
    icon: Heart,
    title: "Genuine Hospitality",
    description: "Every interaction is an opportunity to create lasting memories.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We pursue perfection in every detail of your experience.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Committed to eco-friendly practices and responsible luxury.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Supporting local artisans and cultural heritage.",
  },
];

const AboutSection = () => {
  const imageRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);
  const frameY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <section id="about" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image with Parallax */}
          <ScrollReveal variant="slideLeft">
            <div ref={imageRef} className="relative">
              <motion.div 
                className="relative rounded-lg overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <motion.img
                  src={heroImage}
                  alt="D-Code Hotel"
                  className="w-full h-[500px] object-cover"
                  style={{ y: imageY, scale: imageScale }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
              </motion.div>
              
              {/* Decorative Frame with Parallax */}
              <motion.div 
                className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold rounded-lg -z-10"
                style={{ y: frameY }}
              />
              
              {/* Stats Card with Animation */}
              <motion.div 
                className="absolute -bottom-8 -left-8 bg-card p-6 rounded-lg card-shadow"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.span 
                  className="font-display text-4xl font-bold text-gold-gradient bg-clip-text text-transparent bg-gold-gradient"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring" }}
                >
                  15+
                </motion.span>
                <p className="font-body text-muted-foreground text-sm mt-1">
                  Years of Excellence
                </p>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal variant="slideRight">
            <div>
              <motion.span 
                className="text-gold font-body text-sm tracking-[0.3em] uppercase"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                Our Story
              </motion.span>
              <motion.h2 
                className="font-display text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                A Legacy of Luxury
              </motion.h2>
              <motion.p 
                className="text-muted-foreground font-body text-lg leading-relaxed mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Since 2009, D-Code Hotel has been the epitome of refined hospitality. 
                Nestled in the heart of the city, our establishment combines timeless 
                elegance with modern sophistication.
              </motion.p>
              <motion.p 
                className="text-muted-foreground font-body leading-relaxed mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Every corner of our hotel tells a story of meticulous craftsmanship 
                and unwavering commitment to excellence. From the grand lobby adorned 
                with original artwork to the carefully curated amenities in each room, 
                we create an atmosphere where luxury feels natural.
              </motion.p>

              {/* Values Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    whileHover={{ x: 10 }}
                    className="flex gap-4 cursor-pointer"
                  >
                    <motion.div 
                      className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0"
                      whileHover={{ scale: 1.2, rotate: 360, backgroundColor: "hsl(var(--gold) / 0.2)" }}
                      transition={{ duration: 0.5 }}
                    >
                      <value.icon className="w-5 h-5 text-gold" />
                    </motion.div>
                    <div>
                      <h4 className="font-display font-semibold text-foreground mb-1">
                        {value.title}
                      </h4>
                      <p className="text-muted-foreground font-body text-sm">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
