import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, Users, BedDouble } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";
import { useRef } from "react";

const BookingSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const decorativeY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const decorativeScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section ref={sectionRef} className="py-24 bg-secondary relative overflow-hidden">
      {/* Decorative Elements with Parallax */}
      <motion.div 
        className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2"
        style={{ y: decorativeY, scale: decorativeScale }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full translate-x-1/2 translate-y-1/2"
        style={{ y: decorativeY, scale: decorativeScale }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <ScrollReveal variant="scale">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-card rounded-2xl card-shadow p-8 md:p-12"
            whileHover={{ boxShadow: "0 30px 60px -20px hsla(30, 10%, 15%, 0.25)" }}
          >
            <div className="text-center mb-10">
              <motion.span 
                className="text-gold font-body text-sm tracking-[0.3em] uppercase"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Start Your Journey
              </motion.span>
              <motion.h2 
                className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Book Your Luxury Stay
              </motion.h2>
            </div>

            {/* Booking Form */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: Calendar, label: "Check In", type: "date" },
                { icon: Calendar, label: "Check Out", type: "date" },
                { icon: Users, label: "Guests", type: "select", options: ["1 Guest", "2 Guests", "3 Guests", "4+ Guests"] },
                { icon: BedDouble, label: "Room Type", type: "select", options: ["Any Room", "Deluxe Room", "Executive Suite", "Presidential Suite"] },
              ].map((field, index) => (
                <motion.div
                  key={field.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="space-y-2"
                >
                  <label className="text-sm font-body text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                    <field.icon className="w-4 h-4 text-gold" />
                    {field.label}
                  </label>
                  {field.type === "date" ? (
                    <motion.input
                      type="date"
                      className="w-full p-4 rounded-lg bg-background border border-border font-body text-foreground focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                      whileFocus={{ scale: 1.02 }}
                    />
                  ) : (
                    <motion.select 
                      className="w-full p-4 rounded-lg bg-background border border-border font-body text-foreground focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
                      whileFocus={{ scale: 1.02 }}
                    >
                      {field.options?.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </motion.select>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Submit Button */}
            <motion.div 
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="gold" size="xl" className="min-w-[250px]">
                  Check Availability
                </Button>
              </motion.div>
            </motion.div>

            {/* Note */}
            <motion.p 
              className="text-center text-muted-foreground font-body text-sm mt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              Best rate guaranteed • Free cancellation • Instant confirmation
            </motion.p>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default BookingSection;
