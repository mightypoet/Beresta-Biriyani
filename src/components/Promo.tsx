import { motion } from 'motion/react';

export function Promo() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-base rounded-2xl border border-accent/30 overflow-hidden shadow-lg p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex flex-col text-center md:text-left">
            <span className="text-[10px] text-accent font-bold uppercase tracking-widest mb-2">Royal Feast Combo</span>
            <h2 className="text-3xl md:text-4xl font-playfair font-bold text-primary mb-4">
              Mutton Kacchi + Kebab + Drinks
            </h2>
            <p className="text-charcoal/70 text-sm max-w-md">Experience the authentic culinary journey of Kolkata with our signature combination, hand-picked for the ultimate dining experience.</p>
          </div>
          
          <div className="flex flex-col md:items-end items-center shrink-0">
            <div className="flex items-center md:flex-col md:items-end gap-3 md:gap-0 mb-4">
              <span className="text-sm line-through text-charcoal/50 font-medium">₹899</span>
              <span className="text-accent-dark text-3xl md:text-4xl font-bold font-playfair">₹699</span>
            </div>
            <button className="maroon-gradient text-accent px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest border border-accent shadow-lg hover:shadow-xl transition-all">
              Order Combo
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
