import { motion } from 'motion/react';
import { GALLERY } from '../data';

export function Gallery() {
  return (
    <section className="py-24 bg-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-accent-dark font-bold tracking-widest uppercase mb-2">Gallery</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary">A Visual Feast</h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:pb-2"
          >
            <p className="text-charcoal/70 max-w-sm">Follow our culinary journey and tag us on Instagram to be featured.</p>
          </motion.div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {GALLERY.map((img, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
               transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx}
              className="relative overflow-hidden group break-inside-avoid shadow-sm"
            >
              <img 
                src={img} 
                alt={`Gallery image ${idx + 1}`} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <div className="w-12 h-12 border-2 border-white/50 rounded-full flex items-center justify-center">
                   <div className="w-2 h-2 bg-white rounded-full"></div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a 
            href="https://www.instagram.com/berestabiriyani/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-block bg-transparent text-primary font-bold py-3 px-8 border border-primary hover:bg-primary hover:text-white transition-colors uppercase tracking-widest text-sm"
          >
            View Instagram
          </a>
        </div>

      </div>
    </section>
  );
}
