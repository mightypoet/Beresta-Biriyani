import { motion } from 'motion/react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export function Hero() {
  const trustBadges = [
    "Freshly Cooked Daily",
    "Premium Ingredients",
    "Authentic Taste",
    "Hygienic Kitchen"
  ];

  return (
    <section id="home" className="relative min-h-[100svh] flex items-center pb-20 pt-32">
      {/* Background Image with Overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=2500&auto=format&fit=crop" 
          alt="Premium Kacchi Biriyani" 
          className="w-full h-full object-cover object-center"
        />
        {/* Deep maroon gradient overlay for text readability and luxury feel */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
        {/* Mobile secondary overlay to ensure text is readable everywhere */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-transparent to-transparent lg:hidden"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full mt-10 lg:mt-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Content */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-playfair text-white leading-tight mb-4">
              Authentic Kolkata Style <br/><span className="italic text-accent">Kacchi Biriyani</span>
            </h1>
            
            <p className="text-base md:text-lg text-white/80 font-poppins mb-10 max-w-xl leading-relaxed">
              Handcrafted with premium rice, aromatic spices, tender meat and generations of culinary heritage. Experience true royalty in every bite.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="gold-gradient text-primary px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2">
                Order Now <ChevronRight size={18} />
              </button>
              <button className="border border-white/30 text-white hover:bg-white/10 px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider backdrop-blur-sm transition-colors flex items-center justify-center">
                Our Story
              </button>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-2">
              {trustBadges.map((badge, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + (idx * 0.1) }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full border border-accent flex items-center justify-center text-accent text-xs shrink-0">
                    ✓
                  </div>
                  <span className="text-[11px] text-white uppercase tracking-wider">{badge}</span>
                </motion.div>
              ))}
            </div>
            
            <p className="mt-8 font-bangla italic text-2xl md:text-3xl text-accent drop-shadow-md">
              "পাক্কি নয়, কাচ্চি বিরিয়ানি"
            </p>
          </motion.div>

          {/* Floating Image Cards (Desktop Only) */}
          <div className="hidden lg:block relative h-[600px] w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute top-[10%] right-[15%] z-20 w-72"
            >
               <div className="glass-dark p-3 rounded-xl shadow-xl border border-accent/20">
                 <img 
                    src="https://i.ytimg.com/vi/4O-ebkXX0X4/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBedlI2JA6ojVX12SA4OiOAqoLdEQ" 
                    alt="Mutton Do Piyaza" 
                    className="w-full h-48 object-cover rounded-lg" 
                 />
                 <div className="p-3 mt-2 flex flex-col">
                   <h3 className="text-white font-playfair text-xl">Mutton Do Piyaza</h3>
                   <span className="text-accent text-[10px] uppercase tracking-widest font-bold mt-1">Recommended</span>
                 </div>
               </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="absolute bottom-[15%] left-[10%] z-30 w-72"
            >
               <div className="bg-surface p-4 rounded-xl shadow-xl border border-accent/10">
                 <img 
                    src="https://i.ytimg.com/vi/u5yuSYpIjbQ/maxresdefault.jpg" 
                    alt="Chicken Bhuna Khichuri" 
                    className="w-full h-48 object-cover rounded-lg" 
                 />
                 <div className="mt-4 flex flex-col">
                   <span className="text-[10px] text-accent font-bold uppercase tracking-widest mb-1">Classic</span>
                   <h3 className="text-primary font-playfair text-xl font-bold">Chicken Bhuna Khichuri</h3>
                 </div>
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
