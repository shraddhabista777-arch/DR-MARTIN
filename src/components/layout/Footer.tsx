import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Newsletter */}
        <div className="lg:col-span-1">
          <h3 className="text-lg font-black tracking-widest mb-6">JOIN THE REBELLION</h3>
          <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
            Sign up for our newsletter and get 10% off your first order. Plus, be the first to know about new drops and collabs.
          </p>
          <form className="flex flex-col space-y-4">
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS"
              className="bg-zinc-900 border border-zinc-700 px-4 py-3 text-sm font-bold uppercase tracking-widest focus:outline-none focus:border-brand-yellow transition-colors"
            />
            <button className="btn-primary w-full py-3">SUBSCRIBE</button>
          </form>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-black tracking-widest mb-6">SHOP</h3>
          <ul className="space-y-4 text-sm font-bold uppercase tracking-widest text-zinc-400">
            <li><Link to="/shop?category=Boots" className="hover:text-brand-yellow transition-colors">Boots</Link></li>
            <li><Link to="/shop?category=Shoes" className="hover:text-brand-yellow transition-colors">Shoes</Link></li>
            <li><Link to="/shop?category=Sandals" className="hover:text-brand-yellow transition-colors">Sandals</Link></li>
            <li><Link to="/shop?new=true" className="hover:text-brand-yellow transition-colors">New Arrivals</Link></li>
            <li><Link to="/shop?bestsellers=true" className="hover:text-brand-yellow transition-colors">Best Sellers</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-black tracking-widest mb-6">SUPPORT</h3>
          <ul className="space-y-4 text-sm font-bold uppercase tracking-widest text-zinc-400">
            <li><Link to="/help" className="hover:text-brand-yellow transition-colors">Help Center</Link></li>
            <li><Link to="/shipping" className="hover:text-brand-yellow transition-colors">Shipping & Returns</Link></li>
            <li><Link to="/size-guide" className="hover:text-brand-yellow transition-colors">Size Guide</Link></li>
            <li><Link to="/track-order" className="hover:text-brand-yellow transition-colors">Track Order</Link></li>
            <li><Link to="/contact" className="hover:text-brand-yellow transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-black tracking-widest mb-6">ABOUT US</h3>
          <ul className="space-y-4 text-sm font-bold uppercase tracking-widest text-zinc-400">
            <li><Link to="/about" className="hover:text-brand-yellow transition-colors">Our Story</Link></li>
            <li><Link to="/culture" className="hover:text-brand-yellow transition-colors">Culture</Link></li>
            <li><Link to="/sustainability" className="hover:text-brand-yellow transition-colors">Sustainability</Link></li>
            <li><Link to="/careers" className="hover:text-brand-yellow transition-colors">Careers</Link></li>
            <div className="flex space-x-4 pt-4">
              <a href="#" className="text-white hover:text-brand-yellow transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white hover:text-brand-yellow transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white hover:text-brand-yellow transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-white hover:text-brand-yellow transition-colors"><Youtube size={20} /></a>
            </div>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600 space-y-4 md:space-y-0">
        <div className="flex space-x-6">
          <span>© 2026 DR. MARTENS</span>
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
        </div>
        <div className="flex items-center space-x-4">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Apple_Pay_logo.svg" alt="Apple Pay" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all cursor-default" />
        </div>
      </div>
    </footer>
  );
};
