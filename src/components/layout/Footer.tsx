"use client";

import Link from "next/link";
import { Globe, Share2, MapPin, Phone, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-16 border-t border-white/5 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="text-3xl font-poppins font-bold text-white tracking-wider block mb-6">
              MINO'S<span className="text-brand-accent">.</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              A premium cafe experience offering authentic Korean food, artisan coffee, and a luxurious ambiance right in Bhilai.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition">
                <Share2 size={18} className="text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand-accent hover:border-brand-accent transition">
                <Globe size={18} className="text-white" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#about" className="hover:text-brand-gold transition">Our Story</Link></li>
              <li><Link href="#menu" className="hover:text-brand-gold transition">Menu</Link></li>
              <li><Link href="#reservation" className="hover:text-brand-gold transition">Reservations</Link></li>
              <li><Link href="#gallery" className="hover:text-brand-gold transition">Gallery</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-accent shrink-0 mt-0.5" />
                <span>Street Number 1, Junwani Rd, near jharokha palace, Smriti Nagar, Bhilai, Chhattisgarh 490020</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-accent shrink-0" />
                <span>+91 123 456 7890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-accent shrink-0" />
                <span>hello@minoscafe.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-poppins font-semibold mb-6">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe for special offers, new menu updates, and event invitations.</p>
            <form className="flex flex-col space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-accent transition"
              />
              <button className="bg-white text-black font-semibold rounded-lg px-4 py-3 text-sm hover:bg-brand-gold transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Mino's Cafe. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
      
      {/* Back to top button */}
      <a 
        href="#" 
        className="absolute bottom-8 right-8 w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center text-white hover:-translate-y-2 transition-transform luxury-shadow"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
}
