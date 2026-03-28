import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="bg-zinc-900 p-8 rounded-full mb-8">
          <ShoppingBag size={64} className="text-zinc-700" />
        </div>
        <h1 className="text-4xl font-black mb-4">YOUR BAG IS EMPTY</h1>
        <p className="text-zinc-500 font-bold uppercase tracking-widest mb-10">Looks like you haven't added anything yet.</p>
        <Link to="/shop" className="btn-primary">START SHOPPING</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl md:text-6xl font-black mb-12">YOUR BAG ({totalItems})</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-8 space-y-8">
            {cart.map(item => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 pb-8 border-b border-zinc-900">
                <Link to={`/product/${item.id}`} className="w-32 sm:w-48 aspect-[4/5] bg-zinc-900 overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </Link>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <Link to={`/product/${item.id}`} className="text-lg font-black uppercase tracking-tight hover:text-brand-yellow transition-colors line-clamp-2">
                      {item.name}
                    </Link>
                    <button 
                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                      className="text-zinc-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <p className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">SIZE: {item.selectedSize}</p>
                  
                  <div className="mt-auto flex justify-between items-end">
                    <div className="flex items-center border border-zinc-800">
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                        className="p-2 hover:bg-zinc-900 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-12 text-center font-black">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                        className="p-2 hover:bg-zinc-900 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <span className="text-xl font-black">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="pt-4">
              <Link to="/shop" className="text-sm font-black uppercase tracking-widest border-b-2 border-brand-yellow pb-1 hover:text-brand-yellow transition-colors">
                CONTINUE SHOPPING
              </Link>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-4">
            <div className="bg-zinc-950 p-8 border border-zinc-900 sticky top-32">
              <h2 className="text-2xl font-black mb-8">ORDER SUMMARY</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-zinc-400">
                  <span>SUBTOTAL</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-zinc-400">
                  <span>SHIPPING</span>
                  <span className="text-brand-yellow">FREE</span>
                </div>
                <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-zinc-400">
                  <span>TAX</span>
                  <span className="text-white">CALCULATED AT CHECKOUT</span>
                </div>
              </div>
              
              <div className="border-t border-zinc-900 pt-6 mb-10">
                <div className="flex justify-between items-end">
                  <span className="text-lg font-black uppercase tracking-widest">TOTAL</span>
                  <span className="text-3xl font-black text-brand-yellow">${subtotal.toFixed(2)}</span>
                </div>
              </div>
              
              <Link to="/checkout" className="btn-primary w-full py-5 flex items-center justify-center gap-3 text-lg">
                CHECKOUT
                <ArrowRight size={20} />
              </Link>
              
              <div className="mt-8 space-y-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 text-center">WE ACCEPT:</p>
                <div className="flex justify-center items-center gap-4 opacity-40 grayscale">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Apple_Pay_logo.svg" alt="Apple Pay" className="h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
