import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShieldCheck, Lock, CreditCard } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      alert('Order placed successfully! Thank you for shopping with Dr. Martens.');
      navigate('/');
    }, 2000);
  };

  if (cart.length === 0) {
    return <div className="min-h-screen bg-black flex items-center justify-center"><Link to="/shop" className="btn-primary">START SHOPPING</Link></div>;
  }

  return (
    <div className="min-h-screen bg-black py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <Link to="/cart" className="flex items-center gap-2 text-sm font-black uppercase tracking-widest hover:text-brand-yellow transition-colors">
            <ChevronLeft size={20} />
            BACK TO BAG
          </Link>
          <div className="flex items-center gap-2 text-zinc-500">
            <Lock size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">SECURE CHECKOUT</span>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Checkout Form */}
          <div className="lg:col-span-7 space-y-12">
            {/* Shipping Info */}
            <section>
              <h2 className="text-2xl font-black mb-8 border-b border-zinc-900 pb-4">1. SHIPPING ADDRESS</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">FIRST NAME</label>
                  <input required type="text" className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 focus:border-brand-yellow outline-none transition-colors" />
                </div>
                <div className="sm:col-span-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">LAST NAME</label>
                  <input required type="text" className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 focus:border-brand-yellow outline-none transition-colors" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">STREET ADDRESS</label>
                  <input required type="text" className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 focus:border-brand-yellow outline-none transition-colors" />
                </div>
                <div className="sm:col-span-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">CITY</label>
                  <input required type="text" className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 focus:border-brand-yellow outline-none transition-colors" />
                </div>
                <div className="sm:col-span-1">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">POSTAL CODE</label>
                  <input required type="text" className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 focus:border-brand-yellow outline-none transition-colors" />
                </div>
              </div>
            </section>

            {/* Payment Info */}
            <section>
              <h2 className="text-2xl font-black mb-8 border-b border-zinc-900 pb-4">2. PAYMENT METHOD</h2>
              <div className="bg-zinc-950 p-6 border border-zinc-800 space-y-6">
                <div className="flex items-center gap-4 p-4 border border-brand-yellow bg-zinc-900">
                  <CreditCard className="text-brand-yellow" />
                  <span className="text-sm font-bold uppercase tracking-widest">CREDIT / DEBIT CARD</span>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">CARD NUMBER</label>
                    <input required type="text" placeholder="0000 0000 0000 0000" className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 focus:border-brand-yellow outline-none transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">EXPIRY DATE</label>
                      <input required type="text" placeholder="MM / YY" className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 focus:border-brand-yellow outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-2">CVV</label>
                      <input required type="text" placeholder="123" className="w-full bg-zinc-900 border border-zinc-800 px-4 py-3 focus:border-brand-yellow outline-none transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <button 
              disabled={isProcessing}
              className="btn-primary w-full py-6 text-xl flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'PROCESSING...' : `PLACE ORDER - $${subtotal.toFixed(2)}`}
              <ShieldCheck size={24} />
            </button>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="bg-zinc-950 p-8 border border-zinc-900 sticky top-32">
              <h2 className="text-xl font-black mb-8 uppercase tracking-widest">ORDER SUMMARY</h2>
              
              <div className="max-h-96 overflow-y-auto space-y-6 mb-8 pr-2 custom-scrollbar">
                {cart.map(item => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                    <div className="w-20 aspect-[4/5] bg-zinc-900 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-black uppercase tracking-tight leading-tight mb-1">{item.name}</h4>
                      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">SIZE: {item.selectedSize} | QTY: {item.quantity}</p>
                      <p className="text-sm font-black">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 border-t border-zinc-900 pt-6">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
                  <span>SUBTOTAL</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
                  <span>SHIPPING</span>
                  <span className="text-brand-yellow">FREE</span>
                </div>
                <div className="flex justify-between text-lg font-black uppercase tracking-widest pt-4 border-t border-zinc-900">
                  <span>TOTAL</span>
                  <span className="text-brand-yellow">${subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
