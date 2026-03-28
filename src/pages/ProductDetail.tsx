import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_PRODUCTS, Product } from '../data';
import { ShoppingBag, Heart, ShieldCheck, Truck, RotateCcw, Star, ChevronRight, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'motion/react';
import { ProductCard } from '../components/shop/ProductCard';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    const found = MOCK_PRODUCTS.find(p => p.id === id);
    if (found) {
      setProduct(found);
      setSelectedSize('');
    }
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) return <div className="min-h-screen bg-black flex items-center justify-center">Loading...</div>;

  const images = [product.image, product.hoverImage, `https://picsum.photos/seed/${product.id}-3/800/1000`, `https://picsum.photos/seed/${product.id}-4/800/1000` ];

  const relatedProducts = MOCK_PRODUCTS.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-black pb-24">
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
        <Link to="/" className="hover:text-white transition-colors">HOME</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-white transition-colors">FOOTWEAR</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?category=${product.category}`} className="hover:text-white transition-colors">{product.category}</Link>
        <ChevronRight size={12} />
        <span className="text-white">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Image Gallery */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="relative aspect-[4/5] bg-zinc-900 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                src={images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            <button 
              onClick={() => setActiveImage(prev => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 hover:bg-brand-yellow hover:text-black transition-all"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => setActiveImage(prev => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 hover:bg-brand-yellow hover:text-black transition-all"
            >
              <ChevronRight size={24} />
            </button>

            {/* Badges */}
            <div className="absolute top-6 left-6 flex flex-col gap-2">
              {product.isNew && <span className="bg-brand-yellow text-black text-xs font-black uppercase tracking-widest px-3 py-1.5">New Arrival</span>}
              {product.isBestSeller && <span className="bg-white text-black text-xs font-black uppercase tracking-widest px-3 py-1.5">Best Seller</span>}
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            {images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`aspect-square bg-zinc-900 overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-brand-yellow' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex text-brand-yellow">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
                ))}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">{product.reviews} REVIEWS</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black mb-4 leading-tight">{product.name}</h1>
            <p className="text-3xl font-black text-brand-yellow">${product.price}</p>
          </div>

          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-black uppercase tracking-widest">SELECT SIZE (UK)</h3>
              <button className="text-[10px] font-bold uppercase tracking-widest border-b border-zinc-500 hover:text-brand-yellow hover:border-brand-yellow transition-colors">SIZE GUIDE</button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-4 text-sm font-bold border-2 transition-all ${selectedSize === size ? 'border-brand-yellow bg-brand-yellow text-black' : 'border-zinc-800 hover:border-zinc-500'}`}
                >
                  {size}
                </button>
              ))}
            </div>
            {product.stock <= 5 && (
              <p className="mt-4 text-red-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                ONLY {product.stock} LEFT IN STOCK - ORDER SOON
              </p>
            )}
          </div>

          <div className="flex flex-col gap-4 mb-12">
            <button 
              onClick={() => selectedSize ? addToCart(product, selectedSize) : alert('Please select a size')}
              className="btn-primary w-full py-5 flex items-center justify-center gap-3 text-lg"
            >
              <ShoppingBag size={24} />
              ADD TO BAG
            </button>
            <button className="btn-outline w-full py-5 flex items-center justify-center gap-3 text-lg">
              <Heart size={24} />
              ADD TO WISHLIST
            </button>
          </div>

          {/* Payment Options */}
          <div className="bg-zinc-950 p-6 border border-zinc-900 mb-12">
            <p className="text-xs font-bold uppercase tracking-widest mb-4">OR PAY IN 4 INTEREST-FREE INSTALLMENTS OF ${(product.price / 4).toFixed(2)} WITH:</p>
            <div className="flex items-center gap-6">
              <span className="text-xl font-black italic tracking-tighter text-zinc-400">Afterpay</span>
              <span className="text-xl font-black italic tracking-tighter text-zinc-400">Klarna.</span>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-6 border-t border-zinc-900 pt-10">
            <div className="flex gap-4">
              <div className="text-brand-yellow"><ShieldCheck size={24} /></div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest mb-1">BUILT TO LAST</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">Constructed with our iconic air-cushioned sole and Goodyear-welted lines.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-brand-yellow"><Truck size={24} /></div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest mb-1">FREE SHIPPING</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">Free standard shipping on all orders over $50.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-brand-yellow"><RotateCcw size={24} /></div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest mb-1">EASY RETURNS</h4>
                <p className="text-xs text-zinc-400 leading-relaxed">30-day free returns policy for your peace of mind.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description Tabs */}
      <section className="max-w-7xl mx-auto px-4 py-24 border-t border-zinc-900 mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-3xl font-black mb-8">PRODUCT DETAILS</h2>
            <p className="text-zinc-400 leading-relaxed mb-8">
              {product.description}
            </p>
            <ul className="space-y-4">
              {[
                'Upper: 100% Leather',
                'Inner: 60% Leather / 40% Textile',
                'Sole: 100% PVC',
                'Iconic yellow welt stitching',
                'AirWair™ air-cushioned sole'
              ].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 bg-brand-yellow"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-black mb-8">CARE INSTRUCTIONS</h2>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Clean away dirt using a damp cloth and allow to dry, then apply Dr. Martens Wonder Balsam, Neutral or coloured wax polish as appropriate, using a Dr. Martens shoe brush.
            </p>
            <Link to="/care" className="text-sm font-black uppercase tracking-widest border-b-2 border-brand-yellow pb-1">LEARN MORE ABOUT CARE</Link>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-4 py-24 border-t border-zinc-900">
        <h2 className="text-4xl font-black mb-12">YOU MAY ALSO LIKE</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
