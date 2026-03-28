import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MOCK_PRODUCTS } from '../data';
import { ProductCard } from '../components/shop/ProductCard';
import { Filter, ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  const activeCategory = searchParams.get('category');
  const isNew = searchParams.get('new') === 'true';

  const filteredProducts = useMemo(() => {
    let result = [...MOCK_PRODUCTS];
    
    if (activeCategory) {
      result = result.filter(p => p.category === activeCategory);
    }
    
    if (isNew) {
      result = result.filter(p => p.isNew);
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, isNew, sortBy]);

  const categories = ['Boots', 'Shoes', 'Sandals'];

  return (
    <div className="min-h-screen bg-black">
      {/* Header / Banner */}
      <div className="bg-zinc-950 py-16 border-b border-zinc-900">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-black mb-4">
            {activeCategory ? activeCategory : isNew ? 'NEW ARRIVALS' : 'ALL FOOTWEAR'}
          </h1>
          <p className="text-zinc-500 font-bold uppercase tracking-widest">
            {filteredProducts.length} PRODUCTS FOUND
          </p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="sticky top-16 z-40 bg-black border-b border-zinc-900 py-4">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <button 
            onClick={() => setIsFilterOpen(true)}
            className="flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-brand-yellow transition-colors"
          >
            <Filter size={18} />
            FILTERS
          </button>

          <div className="relative group">
            <button className="flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-brand-yellow transition-colors">
              SORT BY: {sortBy.replace('-', ' ')}
              <ChevronDown size={18} />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-zinc-900 border border-zinc-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              {[
                { label: 'Featured', value: 'featured' },
                { label: 'Price: Low to High', value: 'price-low' },
                { label: 'Price: High to Low', value: 'price-high' },
                { label: 'Top Rated', value: 'rating' },
              ].map(option => (
                <button 
                  key={option.value}
                  onClick={() => setSortBy(option.value)}
                  className={`w-full text-left px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-yellow hover:text-black transition-colors ${sortBy === option.value ? 'bg-brand-yellow text-black' : ''}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-32 text-center">
            <h2 className="text-2xl font-black mb-4">NO PRODUCTS FOUND</h2>
            <button 
              onClick={() => setSearchParams({})}
              className="btn-outline"
            >
              CLEAR ALL FILTERS
            </button>
          </div>
        )}
      </div>

      {/* Filter Sidebar */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 z-[60]"
              onClick={() => setIsFilterOpen(false)}
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-black z-[70] p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-2xl font-black tracking-widest">FILTERS</h2>
                <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-12">
                {/* Category Filter */}
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest mb-6 border-b border-zinc-800 pb-2">CATEGORY</h3>
                  <div className="flex flex-col gap-4">
                    {categories.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => {
                          setSearchParams({ category: cat });
                          setIsFilterOpen(false);
                        }}
                        className={`text-left text-lg font-bold uppercase tracking-widest hover:text-brand-yellow transition-colors ${activeCategory === cat ? 'text-brand-yellow' : 'text-zinc-400'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Filter */}
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest mb-6 border-b border-zinc-800 pb-2">SIZE</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {['UK 3', 'UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'].map(size => (
                      <button key={size} className="border border-zinc-800 py-3 text-xs font-bold hover:border-brand-yellow hover:text-brand-yellow transition-all">
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <h3 className="text-sm font-black uppercase tracking-widest mb-6 border-b border-zinc-800 pb-2">PRICE RANGE</h3>
                  <div className="flex flex-col gap-4">
                    {['Under $100', '$100 - $150', '$150 - $200', 'Over $200'].map(range => (
                      <label key={range} className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-5 h-5 border-2 border-zinc-700 group-hover:border-brand-yellow transition-colors"></div>
                        <span className="text-sm font-bold uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-zinc-800 flex gap-4">
                <button 
                  onClick={() => {
                    setSearchParams({});
                    setIsFilterOpen(false);
                  }}
                  className="flex-1 btn-outline py-3 text-xs"
                >
                  RESET
                </button>
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="flex-1 btn-primary py-3 text-xs"
                >
                  APPLY
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
