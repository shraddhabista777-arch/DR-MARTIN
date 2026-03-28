import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/about-hero/1920/1080" 
            alt="About Hero" 
            className="w-full h-full object-cover brightness-50 grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black tracking-tighter mb-4"
          >
            OUR STORY
          </motion.h1>
          <p className="text-xl font-bold uppercase tracking-[0.3em] text-brand-yellow">SINCE 1960</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 max-w-4xl mx-auto px-4">
        <div className="space-y-16">
          <div className="text-center">
            <h2 className="text-4xl font-black mb-8">THE BEGINNING</h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Dr. Martens' appeal to people who have their own individual style but share a united spirit – authentic characters who stand for something. People who possess a proud sense of self-expression. People who are different.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <img src="https://picsum.photos/seed/history-1/800/1000" alt="History" className="w-full aspect-[3/4] object-cover" referrerPolicy="no-referrer" />
            <div className="space-y-6">
              <h3 className="text-2xl font-black">A WORKER'S BOOT</h3>
              <p className="text-zinc-400 leading-relaxed">
                Originally, Dr. Martens was a modest work-wear boot that was even sold as a gardening shoe at one stage. So, how did this utilitarian boot transform into one of the most culturally relevant brands of the modern era?
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h3 className="text-2xl font-black">CULTURAL ICON</h3>
              <p className="text-zinc-400 leading-relaxed">
                The 1960s saw the boot adopted by the first wave of multi-cultural, music-loving skinheads – who proudly championed British working-class style. Shortly after, Pete Townshend of The Who became the first high-profile individual to wear them as a symbol of his own working-class pride and rebellious attitude.
              </p>
            </div>
            <img src="https://picsum.photos/seed/history-2/800/1000" alt="Culture" className="w-full aspect-[3/4] object-cover order-1 md:order-2" referrerPolicy="no-referrer" />
          </div>

          <div className="text-center pt-16">
            <h2 className="text-4xl font-black mb-8">STAND FOR SOMETHING</h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-12">
              Today, Dr. Martens is a global brand that continues to represent rebellion, authenticity, and durability. Whether you're at a festival, on the street, or at work, Dr. Martens are built to be worn your way.
            </p>
            <Link to="/shop" className="btn-primary">SHOP THE COLLECTION</Link>
          </div>
        </div>
      </section>
    </div>
  );
};
