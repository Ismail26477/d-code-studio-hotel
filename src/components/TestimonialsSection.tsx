import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Quote } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useRef } from "react";

const testimonials = [
  {
    id: 1,
    name: "James Richardson",
    role: "Business Executive",
    text: "The Presidential Suite exceeded all expectations. The attention to detail and personalized service made our anniversary celebration truly magical. An absolute gem!",
    rating: 5,
    initials: "JR",
  },
  {
    id: 2,
    name: "Sofia Martinez",
    role: "Travel Blogger",
    text: "I've stayed at luxury hotels worldwide, and D-Code Hotel stands out for its perfect blend of elegance and warmth. The spa treatments are divine!",
    rating: 5,
    initials: "SM",
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "Tech Entrepreneur",
    text: "From the moment we arrived, we felt like royalty. The concierge service is exceptional, and the restaurant offers an unforgettable culinary journey.",
    rating: 5,
    initials: "MC",
  },
];

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section ref={sectionRef} className="py-24 bg-dark-gradient relative overflow-hidden">
      {/* Parallax Background Effect */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        style={{ y: backgroundY }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <ScrollReveal variant="fadeUp">
          <div className="text-center mb-16">
            <span className="text-gold font-body text-sm tracking-[0.3em] uppercase">
              Guest Experiences
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              What Our Guests Say
            </h2>
            <p className="text-primary-foreground/70 font-body max-w-2xl mx-auto text-lg">
              Discover why discerning travelers choose D-Code Hotel for their 
              most precious moments.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={cardVariants}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 p-8 rounded-lg cursor-pointer"
            >
              {/* Quote Icon */}
              <motion.div
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 15 }}
                transition={{ duration: 0.3 }}
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-gold/30" />
              </motion.div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <Star className="w-4 h-4 text-gold fill-gold" />
                  </motion.div>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-primary-foreground/90 font-body leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <motion.div 
                  className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-primary font-display font-bold">
                    {testimonial.initials}
                  </span>
                </motion.div>
                <div>
                  <h4 className="font-display font-semibold text-primary-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-primary-foreground/60 font-body text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-primary-foreground/10"
        >
          {[
            { value: "15+", label: "Years of Excellence" },
            { value: "50K+", label: "Happy Guests" },
            { value: "4.9", label: "Average Rating" },
            { value: "25+", label: "Industry Awards" },
          ].map((stat, index) => (
            <motion.div 
              key={stat.label} 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              <motion.span 
                className="font-display text-4xl md:text-5xl font-bold text-gold-gradient bg-clip-text text-transparent bg-gold-gradient inline-block"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1, type: "spring" }}
              >
                {stat.value}
              </motion.span>
              <p className="text-primary-foreground/60 font-body text-sm mt-2 uppercase tracking-wider">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
