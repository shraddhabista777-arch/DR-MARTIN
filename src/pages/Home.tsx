import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { MOCK_PRODUCTS } from '../data';
import { ProductCard } from '../components/shop/ProductCard';

export const Home: React.FC = () => {
  const categories = [
    { name: 'Boots', image: 'https://picsum.photos/seed/boots-cat/800/1000', href: '/shop?category=Boots' },
    { name: 'Shoes', image: 'https://picsum.photos/seed/shoes-cat/800/1000', href: '/shop?category=Shoes' },
    { name: 'Sandals', image: 'https://picsum.photos/seed/sandals-cat/800/1000', href: '/shop?category=Sandals' },
    { name: 'New Arrivals', image: 'https://picsum.photos/seed/new-cat/800/1000', href: '/shop?new=true' },
  ];

  const bestSellers = MOCK_PRODUCTS.filter(p => p.isBestSeller);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/drmartens-hero/1920/1080" 
            alt="Hero" 
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-6xl md:text-8xl font-black mb-6 leading-[0.9]">
              BUILT TO LAST.<br />
              <span className="text-brand-yellow">WORN YOUR WAY.</span>
            </h1>
            <p className="text-lg md:text-xl font-bold uppercase tracking-widest mb-10 text-zinc-300">
              Iconic silhouettes for those who stand for something.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary">SHOP NOW</Link>
              <Link to="/about" className="btn-outline">OUR STORY</Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-brand-yellow to-transparent"></div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl font-black">SHOP BY CATEGORY</h2>
            <Link to="/shop" className="text-sm font-bold uppercase tracking-widest border-b-2 border-brand-yellow pb-1 hover:text-brand-yellow transition-colors">
              VIEW ALL
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div 
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={cat.href} className="group relative block aspect-[3/4] overflow-hidden">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-black tracking-widest text-white drop-shadow-lg">{cat.name}</span>
                  </div>
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-brand-yellow text-black p-2 rounded-full">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl font-black">BEST SELLERS</h2>
            <div className="flex gap-2">
              <button className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">←</button>
              <button className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">→</button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/heritage/1920/1080" 
            alt="Heritage" 
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="text-brand-yellow text-sm font-black tracking-[0.3em] uppercase mb-6 block">SINCE 1960</span>
          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">SIX DECADES OF REBELLION</h2>
          <p className="text-lg text-zinc-300 leading-relaxed mb-12">
            From workwear boots to cultural icons. Dr. Martens have been worn by workers, musicians, and rebels for over 60 years. Our boots are built to last, but it's the people who wear them that give them their spirit.
          </p>
          <Link to="/about" className="btn-outline">DISCOVER OUR HERITAGE</Link>
        </div>
      </section>

      {/* Social Proof / UGC */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">WORN BY YOU</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-widest">TAG @DRMARTENSOFFICIAL TO BE FEATURED</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="aspect-square bg-zinc-900 overflow-hidden group">
                <img 
                  src={`https://picsum.photos/seed/ugc-${i}/600/600`} 
                  alt="UGC" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="py-24 bg-brand-yellow">
        <div className="max-w-4xl mx-auto px-4 text-center text-black">
          <h2 className="text-4xl md:text-5xl font-black mb-4">WANT 10% OFF?</h2>
          <p className="text-lg font-bold uppercase tracking-widest mb-10">JOIN OUR COMMUNITY FOR EXCLUSIVE DROPS AND OFFERS.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="ENTER YOUR EMAIL"
              className="flex-1 bg-white border-2 border-black px-6 py-4 font-bold uppercase tracking-widest focus:outline-none"
            />
            <button className="bg-black text-white px-8 py-4 font-black uppercase tracking-widest hover:bg-zinc-800 transition-colors">
              SIGN UP
            </button>
          </form>
          <p className="mt-6 text-[10px] font-bold uppercase tracking-widest opacity-60">
            BY SIGNING UP YOU AGREE TO OUR PRIVACY POLICY.
          </p>
        </div>
      </section>
    </div>
  );
};
