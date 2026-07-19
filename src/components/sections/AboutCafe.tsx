"use client";

import { motion } from "framer-motion";

export default function AboutCafe() {
  return (
    <section id="about" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[600px] w-full rounded-2xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80" 
                alt="Cafe Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            
            <div className="absolute -bottom-8 -right-8 glass-panel p-8 rounded-2xl w-64 luxury-shadow hidden md:block">
              <h4 className="text-4xl font-poppins font-bold text-brand-gold mb-2">4.8</h4>
              <p className="text-sm text-gray-300">Average rating on Google based on 54 authentic reviews.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-brand-accent font-outfit tracking-widest text-sm uppercase mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-8 leading-tight">
              A Taste of Korea,<br/> Heart of Bhilai.
            </h2>
            
            <div className="space-y-6 text-gray-300 font-inter leading-relaxed">
              <p>
                Founded with a passion for authentic culinary experiences, Mino's Cafe brings the vibrant streets of Seoul directly to Chhattisgarh. We believe that great food is an experience, meant to be shared in a beautiful, welcoming environment.
              </p>
              <p>
                From our meticulously prepared Korean Ramen to our signature spicy exotic veggies, every dish tells a story of tradition, flavor, and uncompromised quality.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-brand-gold font-poppins font-bold text-2xl mb-2">2023</h4>
                <p className="text-sm text-gray-400">Established in Smriti Nagar, Bhilai.</p>
              </div>
              <div>
                <h4 className="text-brand-gold font-poppins font-bold text-2xl mb-2">100%</h4>
                <p className="text-sm text-gray-400">Authentic recipes & ingredients.</p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 flex items-center gap-6">
              <img 
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d" 
                alt="Founder" 
                className="w-16 h-16 rounded-full grayscale border-2 border-brand-gold"
              />
              <div>
                <h5 className="text-white font-semibold font-poppins text-lg">Mino</h5>
                <span className="text-brand-accent text-sm font-outfit">Founder & Head Chef</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
