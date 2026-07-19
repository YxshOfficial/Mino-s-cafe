"use client";

import { motion } from "framer-motion";
import { Leaf, Clock, Heart, Coffee, ShieldCheck, MapPin } from "lucide-react";

const features = [
  { icon: Heart, title: "Authentic Taste", desc: "Original Korean recipes brought to Bhilai." },
  { icon: Leaf, title: "Fresh Ingredients", desc: "Locally sourced, premium quality produce." },
  { icon: Coffee, title: "Artisan Ambience", desc: "Instagram-worthy corners and luxury seating." },
  { icon: ShieldCheck, title: "Quality Assured", desc: "Hygienic preparation with top standards." },
  { icon: Clock, title: "Fast Service", desc: "No long waiting times for your cravings." },
  { icon: MapPin, title: "Prime Location", desc: "Easily accessible in Smriti Nagar, Bhilai." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative Blur Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-accent/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-brand-gold font-outfit tracking-widest text-sm uppercase mb-2 block">The Experience</span>
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4">Why Choose Mino's</h2>
          <p className="text-gray-400">Discover why we are Bhilai's most loved destination for premium Korean cuisine and coffee.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-accent/20 transition-colors">
                <feature.icon size={28} className="text-brand-gold group-hover:text-brand-accent transition-colors" />
              </div>
              <h3 className="text-xl font-poppins font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
