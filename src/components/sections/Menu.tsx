"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";

const menuCategories = ["All", "Korean", "Beverages", "Desserts", "Veg"];

const menuItems = [
  { id: 1, name: "Spicy Korean Ramen", price: "₹150", cat: "Korean", type: "Veg", desc: "Authentic spicy noodles with exotic veggies.", cals: 320 },
  { id: 2, name: "Classic Bibimbap", price: "₹180", cat: "Korean", type: "Veg", desc: "Mixed rice with assorted vegetables and gochujang.", cals: 450 },
  { id: 3, name: "Korean Fried Chicken", price: "₹200", cat: "Korean", type: "Non-Veg", desc: "Crispy double-fried chicken in sweet & spicy sauce.", cals: 550 },
  { id: 4, name: "Tteokbokki", price: "₹160", cat: "Korean", type: "Veg", desc: "Simmered rice cakes in spicy chili paste.", cals: 380 },
  { id: 5, name: "Artisan Coffee", price: "₹120", cat: "Beverages", type: "Veg", desc: "Premium roasted coffee beans brewed to perfection.", cals: 15 },
  { id: 6, name: "Boba Bubble Tea", price: "₹140", cat: "Beverages", type: "Veg", desc: "Classic milk tea with chewy tapioca pearls.", cals: 280 },
  { id: 7, name: "Matcha Cheesecake", price: "₹180", cat: "Desserts", type: "Veg", desc: "Rich cheesecake infused with premium matcha green tea.", cals: 420 },
  { id: 8, name: "Kimchi Fried Rice", price: "₹150", cat: "Korean", type: "Veg", desc: "Fried rice cooked with fermented kimchi and veggies.", cals: 390 },
];

export default function Menu() {
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");

  const filteredMenu = menuItems.filter((item) => {
    const matchesCat = activeCat === "All" || item.cat === activeCat || (activeCat === "Veg" && item.type === "Veg");
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.desc.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <section id="menu" className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-outfit tracking-widest text-sm uppercase mb-2 block">Culinary Arts</span>
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-8">Our Menu</h2>
          
          <div className="flex flex-col md:flex-row justify-between items-center max-w-4xl mx-auto gap-6">
            {/* Categories */}
            <div className="flex flex-wrap justify-center gap-3">
              {menuCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCat(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCat === cat 
                      ? "bg-brand-gold text-black" 
                      : "bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:border-brand-gold/50"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <input 
                type="text" 
                placeholder="Search menu..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-2 pl-10 text-sm text-white focus:outline-none focus:border-brand-accent transition"
              />
              <Search size={16} className="text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <AnimatePresence>
            {filteredMenu.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-brand-gold/50 transition-colors group"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-poppins font-semibold text-white group-hover:text-brand-gold transition-colors">{item.name}</h3>
                    {item.type === "Veg" && <span className="w-2 h-2 rounded-full bg-green-500" title="Vegetarian" />}
                    {item.type === "Non-Veg" && <span className="w-2 h-2 rounded-full bg-red-500" title="Non-Vegetarian" />}
                  </div>
                  <p className="text-gray-400 text-sm mb-2">{item.desc}</p>
                  <span className="text-xs text-brand-accent font-outfit bg-brand-accent/10 px-2 py-1 rounded">{item.cals} kcal</span>
                </div>
                <div className="text-xl font-bold text-white shrink-0">
                  {item.price}
                </div>
              </motion.div>
            ))}
            {filteredMenu.length === 0 && (
              <div className="col-span-full text-center text-gray-500 py-12">
                No items found matching your search.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
