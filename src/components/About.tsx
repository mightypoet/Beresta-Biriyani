import { motion } from 'motion/react';
import { ChefHat, UtensilsCrossed, Leaf, Flame } from 'lucide-react';

export function About() {
  const features = [
    { icon: <Leaf size={28} />, title: 'Premium Ingredients', desc: 'Handpicked spices and finest basmati.' },
    { icon: <ChefHat size={28} />, title: 'Authentic Recipes', desc: 'Passed down through generations.' },
    { icon: <Flame size={28} />, title: 'Fresh Preparation', desc: 'Cooked fresh daily in limited batches.' },
    { icon: <UtensilsCrossed size={28} />, title: 'Royal Taste', desc: 'A cinematic culinary experience.' },
  ];

  return (
    <section id="about" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 border-8 border-white shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&w=800&q=80" 
                alt="Chef preparing royal dish" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Outline accent box */}
            <div className="absolute top-8 -right-8 w-full h-full border border-accent/40 z-0 hidden md:block"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8 }}
          >
            <h4 className="text-accent-dark font-bold tracking-widest uppercase mb-2">Our Story</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
              The Legacy of Beresta
            </h2>
            <div className="w-20 h-1 bg-accent mb-8"></div>
            
            <p className="text-charcoal/80 mb-6 text-lg leading-relaxed">
              Beresta Biriyani brings the authentic taste of Kolkata's royal biriyani tradition to your table. Every dish is prepared with carefully selected ingredients, aromatic spices, and traditional slow-cooking techniques.
            </p>
            
            <p className="text-charcoal/80 mb-10 text-lg leading-relaxed">
              We don't just cook food; we craft an experience that transports you to the grand dining halls of the Nawabs.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-full bg-base flex items-center justify-center text-primary shrink-0 border border-accent/20">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal text-lg mb-1">{feature.title}</h4>
                    <p className="text-sm text-charcoal/60 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
