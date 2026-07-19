"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-0 relative h-[600px] bg-brand-bg flex items-center">
      {/* Google Map Mock - Using an image or iframe. For production, use actual Google Maps iframe */}
      <div className="absolute inset-0 z-0 grayscale opacity-40">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118944.35105268494!2d81.25807954999999!3d21.1938477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a293c6ba203e053%3A0x6b2d2db73b64c071!2sSmriti%20Nagar%2C%20Bhilai%2C%20Chhattisgarh!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex justify-end">
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 md:p-10 rounded-2xl w-full md:max-w-md bg-black/80 backdrop-blur-md border border-white/10 luxury-shadow"
        >
          <span className="text-brand-accent font-outfit tracking-widest text-sm uppercase mb-2 block">Reach Out</span>
          <h2 className="text-3xl font-poppins font-bold text-white mb-6">Find Us</h2>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-brand-gold font-semibold mb-1">Address</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Street Number 1, Junwani Rd, <br/>
                near jharokha palace, Smriti Nagar, <br/>
                Bhilai, Chhattisgarh 490020
              </p>
            </div>
            
            <div>
              <h4 className="text-brand-gold font-semibold mb-1">Opening Hours</h4>
              <p className="text-gray-300 text-sm">Everyday: 11:00 AM – 11:30 PM</p>
            </div>

            <div className="pt-6 border-t border-white/10 flex gap-4">
              <a 
                href="#" 
                className="flex-1 bg-white hover:bg-gray-200 text-black font-semibold py-3 rounded-xl transition text-center text-sm"
              >
                Get Directions
              </a>
              <a 
                href="#" 
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-semibold py-3 px-6 rounded-xl transition text-sm shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
