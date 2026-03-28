import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../../data';
import { ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  return (
    <div 
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isNew && (
          <span className="bg-brand-yellow text-black text-[10px] font-black uppercase tracking-widest px-2 py-1">
            New
          </span>
        )}
        {product.isBestSeller && (
          <span className="bg-white text-black text-[10px] font-black uppercase tracking-widest px-2 py-1">
            Best Seller
          </span>
        )}
        {product.stock <= 5 && (
          <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-2 py-1">
            Low Stock
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button className="absolute top-4 right-4 z-10 text-white hover:text-brand-yellow transition-colors">
        <Heart size={20} />
      </button>

      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-zinc-900">
        <motion.img 
          src={isHovered ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
          <button 
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, product.sizes[0]);
            }}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 text-xs"
          >
            <ShoppingBag size={16} />
            QUICK ADD
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="mt-4 flex flex-col gap-1">
        <Link to={`/product/${product.id}`} className="text-sm font-bold uppercase tracking-widest hover:text-brand-yellow transition-colors line-clamp-1">
          {product.name}
        </Link>
        <div className="flex justify-between items-center">
          <span className="text-lg font-black">${product.price}</span>
          <div className="flex items-center gap-1">
            <span className="text-brand-yellow">★</span>
            <span className="text-[10px] font-bold">{product.rating} ({product.reviews})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
