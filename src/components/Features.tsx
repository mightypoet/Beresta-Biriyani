import { motion } from 'motion/react';
import { BadgeCheck, Truck, Users, Flame, Star, Coffee } from 'lucide-react';

export function Features() {
  const features = [
    { icon: <Users size={32} />, title: 'Expert Chefs', desc: 'Masters of Mughlai cuisine with decades of combined culinary experience.' },
    { icon: <Coffee size={32} />, title: 'Premium Meat', desc: 'Only the tenderest, highest-grade cuts selected daily.' },
    { icon: <Star size={32} />, title: 'Finest Basmati', desc: 'Extra long-grain fragrant rice, aged to perfection.' },
    { icon: <Flame size={32} />, title: 'Traditional Dum', desc: 'Slow-cooked over charcoal to seal in majestic flavors.' },
    { icon: <Truck size={32} />, title: 'Fast Delivery', desc: 'Hot and fresh directly to your doorstep in secure packaging.' },
    { icon: <BadgeCheck size={32} />, title: 'Customer Favourite', desc: 'Consistently rated 5-stars by thousands of food lovers.' },
  ];

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/arabesque.png")' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-accent font-bold tracking-widest uppercase mb-2">Why Choose Us</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold mb-6">The Royal Difference</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              key={idx}
              className="glass-dark p-8 md:p-10 text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 mx-auto bg-accent/20 rounded-full flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-primary transition-colors duration-300 border border-accent/30">
                {item.icon}
              </div>
              <h3 className="text-xl font-playfair font-bold text-white mb-3">{item.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
