import { motion } from 'motion/react';
import { MENU_ITEMS } from '../data';
import { ShoppingBag } from 'lucide-react';

export function Menu() {
  return (
    <section id="menu" className="py-24 bg-base relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-accent-dark font-bold tracking-widest uppercase mb-2">Discover Our</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">Signature Dishes</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU_ITEMS.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={item.id}
              className="group bg-white rounded-xl border border-accent/10 shadow-md hover:shadow-xl transition-all duration-300 relative flex flex-col overflow-hidden"
            >
              {item.badge && (
                <div className="absolute top-4 right-4 z-10 bg-accent text-primary text-[10px] font-bold uppercase tracking-widest py-1 px-3 rounded-full shadow-md">
                  {item.badge}
                </div>
              )}
              <div className="relative h-64 overflow-hidden border-b border-accent/10">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <span className="text-[10px] text-accent font-bold uppercase tracking-widest mb-1">{item.badge || "Signature"}</span>
                <h3 className="text-xl font-playfair font-bold text-primary mb-2">
                  {item.name}
                </h3>
                <p className="text-charcoal/60 text-xs leading-relaxed mb-6 flex-grow">
                  {item.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-primary font-bold text-lg">{item.price}</span>
                  <a 
                    href={`https://wa.me/6289582145?text=${encodeURIComponent(`Hi Beresta Biriyani! I would like to order the ${item.name} for ₹${item.price.replace('₹', '')}. Please let me know the delivery details for my location: `)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] font-bold uppercase border-b border-accent text-primary flex items-center gap-1 hover:text-accent transition-colors pb-0.5"
                  >
                    Order Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="maroon-gradient text-accent px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest border border-accent shadow-lg hover:shadow-xl transition-all">
            View Full Menu
          </button>
        </div>

      </div>
    </section>
  );
}
