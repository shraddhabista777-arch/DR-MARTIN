import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Boots', href: '/shop?category=Boots' },
    { name: 'Shoes', href: '/shop?category=Shoes' },
    { name: 'Sandals', href: '/shop?category=Sandals' },
    { name: 'New Arrivals', href: '/shop?new=true' },
    { name: 'About', href: '/about' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-zinc-800">
      {/* Free Shipping Banner */}
      <div className="bg-brand-yellow text-black text-[10px] font-bold uppercase tracking-widest py-1.5 text-center">
        Free Standard Shipping on Orders Over $50
      </div>

      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setIsMenuOpen(true)}
        >
          <Menu size={24} />
        </button>

        {/* Logo */}
        <Link to="/" className="flex flex-col items-center">
          <span className="text-2xl font-black tracking-tighter leading-none">DR. MARTENS</span>
          <div className="h-0.5 w-full bg-brand-yellow mt-0.5"></div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map(link => (
            <Link 
              key={link.name} 
              to={link.href}
              className="text-sm font-bold uppercase tracking-widest hover:text-brand-yellow transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-4">
          <button 
            className="hover:text-brand-yellow transition-colors"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search size={20} />
          </button>
          <Link to="/wishlist" className="hidden sm:block hover:text-brand-yellow transition-colors">
            <Heart size={20} />
          </Link>
          <Link to="/account" className="hidden sm:block hover:text-brand-yellow transition-colors">
            <User size={20} />
          </Link>
          <Link to="/cart" className="relative hover:text-brand-yellow transition-colors">
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-yellow text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* Mobile Menu Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-[60]"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-4/5 max-w-sm bg-black z-[70] p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <span className="text-xl font-black tracking-tighter">DR. MARTENS</span>
                <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
              </div>
              <div className="flex flex-col space-y-6">
                {navLinks.map(link => (
                  <Link 
                    key={link.name} 
                    to={link.href}
                    className="text-2xl font-bold uppercase tracking-widest"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="mt-auto pt-12 border-t border-zinc-800 space-y-4">
                <Link to="/account" className="flex items-center space-x-4 text-lg font-bold uppercase tracking-widest">
                  <User size={20} />
                  <span>Account</span>
                </Link>
                <Link to="/wishlist" className="flex items-center space-x-4 text-lg font-bold uppercase tracking-widest">
                  <Heart size={20} />
                  <span>Wishlist</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="absolute top-full left-0 w-full bg-black border-b border-zinc-800 overflow-hidden"
          >
            <div className="max-w-3xl mx-auto px-4 py-8">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="SEARCH FOR BOOTS, SHOES, ACCESSORIES..."
                  className="w-full bg-transparent border-b-2 border-zinc-700 py-4 text-xl font-bold uppercase tracking-widest focus:outline-none focus:border-brand-yellow transition-colors"
                  autoFocus
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 text-brand-yellow">
                  <Search size={24} />
                </button>
              </div>
              <div className="mt-6 flex flex-wrap gap-4">
                <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Trending:</span>
                {['1460', 'Jadon', 'Platform', 'Sinclair'].map(tag => (
                  <button key={tag} className="text-xs font-bold uppercase tracking-widest hover:text-brand-yellow transition-colors">
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
