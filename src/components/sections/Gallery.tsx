"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Food", "Interior", "Events"];

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80", category: "Interior", height: "h-64" },
  { id: 2, src: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=600&q=80", category: "Food", height: "h-80" },
  { id: 3, src: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?auto=format&fit=crop&w=600&q=80", category: "Food", height: "h-64" },
  { id: 4, src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80", category: "Interior", height: "h-96" },
  { id: 5, src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80", category: "Events", height: "h-72" },
  { id: 6, src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=600&q=80", category: "Food", height: "h-64" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredImages = images.filter(
    (img) => activeTab === "All" || img.category === activeTab
  );

  return (
    <section id="gallery" className="py-24 bg-brand-bg">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <span className="text-brand-accent font-outfit tracking-widest text-sm uppercase mb-2 block">Visuals</span>
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-8">The Gallery</h2>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === cat 
                    ? "bg-white text-black" 
                    : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Layout using CSS Columns */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`relative overflow-hidden rounded-2xl group break-inside-avoid ${img.height}`}
              >
                <img 
                  src={img.src} 
                  alt={img.category} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-brand-accent text-white px-4 py-2 rounded-full text-xs uppercase tracking-widest translate-y-4 group-hover:translate-y-0 transition-transform">
                    View
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
