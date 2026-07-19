"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";

const dishes = [
  {
    name: "Spicy Korean Ramen",
    price: "₹150",
    description: "Authentic spicy noodles with exotic veggies and boiled egg.",
    image: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Classic Bibimbap",
    price: "₹180",
    description: "Mixed rice with meat and assorted vegetables.",
    image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Korean Fried Chicken",
    price: "₹200",
    description: "Crispy double-fried chicken in sweet and spicy sauce.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Artisan Coffee",
    price: "₹120",
    description: "Premium roasted coffee beans brewed to perfection.",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function FeaturedDishes() {
  return (
    <section className="py-24 bg-brand-bg relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <span className="text-brand-accent font-outfit tracking-widest text-sm uppercase mb-2 block">Our Signatures</span>
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white">Featured Dishes</h2>
          </div>
          <button className="hidden md:block text-brand-gold font-medium hover:text-white transition mt-4 md:mt-0">
            View Full Menu →
          </button>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {dishes.map((dish, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="group relative bg-[#1a1a1a] rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent opacity-80" />
              </div>
              
              <div className="p-6 relative">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-poppins font-semibold text-white">{dish.name}</h3>
                  <span className="text-brand-gold font-semibold">{dish.price}</span>
                </div>
                <p className="text-gray-400 text-sm mb-6 line-clamp-2">{dish.description}</p>
                
                <button className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-accent hover:rotate-90 transition-all absolute bottom-6 right-6">
                  <Plus size={20} />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <button className="md:hidden w-full mt-10 text-brand-gold font-medium hover:text-white transition text-center border border-brand-gold rounded-full py-3">
          View Full Menu
        </button>
      </div>
    </section>
  );
}
