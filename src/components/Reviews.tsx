import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { REVIEWS } from '../data';

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-accent-dark font-bold tracking-widest uppercase mb-2">Testimonials</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">What Our Guests Say</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={review.id}
              className="bg-white p-8 shadow-lg border border-accent/10 relative"
            >
              {/* Quote icon water mark */}
              <div className="absolute top-4 right-6 text-6xl text-primary/5 font-playfair leading-none">"</div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-charcoal/80 mb-8 italic relative z-10 leading-relaxed text-sm md:text-base min-h-[80px]">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={review.image} 
                  alt={review.author} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-accent"
                />
                <div>
                  <h4 className="font-bold text-primary">{review.author}</h4>
                  <span className="text-xs text-charcoal/50 uppercase tracking-wider">Verified Buyer</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
