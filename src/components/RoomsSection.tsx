import { motion, useScroll, useTransform } from "framer-motion";
import { Users, Maximize2, Wifi, Coffee } from "lucide-react";
import { Button } from "@/components/ui/button";
import roomSuite from "@/assets/room-suite.jpg";
import roomDeluxe from "@/assets/room-deluxe.jpg";
import ScrollReveal from "./ScrollReveal";
import { useRef } from "react";

const rooms = [
  {
    id: 1,
    name: "Presidential Suite",
    description: "Our most prestigious accommodation featuring panoramic city views, a private terrace, and butler service.",
    image: roomSuite,
    price: 899,
    size: "120 m²",
    guests: 4,
    features: ["King Bed", "City View", "Butler Service", "Private Terrace"],
  },
  {
    id: 2,
    name: "Deluxe Room",
    description: "Elegant comfort with contemporary design, premium amenities, and stunning garden views.",
    image: roomDeluxe,
    price: 299,
    size: "45 m²",
    guests: 2,
    features: ["Queen Bed", "Garden View", "Mini Bar", "Rainfall Shower"],
  },
];

const RoomCard = ({ room, index }: { room: typeof rooms[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <ScrollReveal
      variant={index % 2 === 0 ? "slideLeft" : "slideRight"}
      delay={index * 0.2}
    >
      <motion.div
        ref={cardRef}
        whileHover={{ y: -10 }}
        transition={{ duration: 0.3 }}
        className="group bg-card rounded-lg overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-500"
      >
        {/* Image with Parallax */}
        <div className="relative h-72 overflow-hidden">
          <motion.img
            src={room.image}
            alt={room.name}
            className="w-full h-[120%] object-cover transition-transform duration-700 group-hover:scale-110"
            style={{ y: imageY }}
          />
          <motion.div 
            className="absolute top-4 right-4 bg-gold px-4 py-2 rounded"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <span className="font-display text-primary font-bold text-lg">
              ${room.price}
            </span>
            <span className="text-primary/70 text-sm font-body"> / night</span>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-8">
          <h3 className="font-display text-2xl font-bold text-foreground mb-3">
            {room.name}
          </h3>
          <p className="text-muted-foreground font-body mb-6 leading-relaxed">
            {room.description}
          </p>

          {/* Room Details */}
          <div className="flex flex-wrap gap-4 mb-6 pb-6 border-b border-border">
            {[
              { icon: Maximize2, text: room.size },
              { icon: Users, text: `${room.guests} Guests` },
              { icon: Wifi, text: "Free WiFi" },
              { icon: Coffee, text: "Breakfast" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
                className="flex items-center gap-2 text-muted-foreground"
              >
                <item.icon className="w-4 h-4 text-gold" />
                <span className="font-body text-sm">{item.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-6">
            {room.features.map((feature, i) => (
              <motion.span
                key={feature}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                className="text-xs font-body font-medium text-foreground/70 bg-secondary px-3 py-1 rounded-full"
              >
                {feature}
              </motion.span>
            ))}
          </div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button variant="goldOutline" className="w-full">
              View Details
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </ScrollReveal>
  );
};

const RoomsSection = () => {
  return (
    <section id="rooms" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal variant="fadeUp">
          <div className="text-center mb-16">
            <motion.span 
              className="text-gold font-body text-sm tracking-[0.3em] uppercase inline-block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Accommodation
            </motion.span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6">
              Our Rooms & Suites
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto text-lg">
              Discover our carefully curated collection of rooms and suites, 
              each designed to provide the ultimate in comfort and luxury.
            </p>
          </div>
        </ScrollReveal>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {rooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>

        {/* View All Rooms */}
        <ScrollReveal variant="fadeUp" delay={0.4}>
          <div className="text-center mt-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="elegant" size="lg">
                View All Rooms
              </Button>
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default RoomsSection;
