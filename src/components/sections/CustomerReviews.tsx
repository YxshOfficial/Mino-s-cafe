"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "priyanshu kaiwart",
    time: "2 months ago",
    content: "The place was quite amazing and the food tastes so good and the service is also good 🧡.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=1"
  },
  {
    name: "JITENDRA KUMAR",
    time: "2 months ago",
    content: "If someone wanna try Korean Ramin, Korean food visit here. Food: 5/5",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=2"
  },
  {
    name: "Rishabh Dey (Rishu)",
    time: "a month ago",
    content: "The food was really good... The atmosphere is really friendly and the staffs are soo good 🤌 most recommended place for family and meet ups.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=3"
  }
];

export default function CustomerReviews() {
  return (
    <section id="reviews" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-brand-gold font-outfit tracking-widest text-sm uppercase mb-2 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white">What Our Guests Say</h2>
          </div>
          <div className="flex items-center gap-4 mt-6 md:mt-0 glass-panel px-6 py-3 rounded-full">
            <div className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
            </div>
            <span className="text-white font-bold">4.8 / 5</span>
            <span className="text-gray-400 text-sm">(54 Reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-[#151515] p-8 rounded-2xl border border-white/5 relative"
            >
              {/* Google Icon Mock */}
              <div className="absolute top-6 right-6 text-2xl font-serif text-white/10">"</div>
              
              <div className="flex gap-1 text-brand-gold mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-gray-300 mb-8 min-h-[80px] leading-relaxed">
                "{review.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-white font-semibold font-poppins">{review.name}</h4>
                  <span className="text-xs text-gray-500">{review.time}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
