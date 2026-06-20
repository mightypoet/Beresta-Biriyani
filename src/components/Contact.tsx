import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-surface border-t border-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-accent-dark font-bold tracking-widest uppercase mb-2">Visit Us</h4>
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">Contact & Location</h2>
            <div className="w-24 h-1 bg-accent mx-auto"></div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Contact Details Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-primary text-white p-8 md:p-12 shadow-xl relative overflow-hidden"
          >
            {/* Background pattern */}
             <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/arabesque.png")' }}></div>
            
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-3xl font-playfair font-bold mb-8">Get in Touch</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-accent/20 flex items-center justify-center shrink-0 border border-accent/30 text-accent">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-1">Restaurant Address</h5>
                      <p className="text-white/70 leading-relaxed text-sm">
                        123 Park Street, Near South City Mall<br/>
                        Kolkata, West Bengal 700016
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-accent/20 flex items-center justify-center shrink-0 border border-accent/30 text-accent">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-1">Phone Number</h5>
                      <p className="text-white/70 text-sm mb-1">+91 98765 43210</p>
                      <p className="text-white/70 text-sm">+91 12345 67890 (Delivery)</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-accent/20 flex items-center justify-center shrink-0 border border-accent/30 text-accent">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-1">Email</h5>
                      <p className="text-white/70 text-sm">info@berestabiriyani.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-accent/20 flex items-center justify-center shrink-0 border border-accent/30 text-accent">
                      <Clock size={20} />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-1">Opening Hours</h5>
                      <p className="text-white/70 text-sm mb-1">Lunch: 12:00 PM - 4:00 PM</p>
                      <p className="text-white/70 text-sm">Dinner: 6:30 PM - 11:30 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <button className="mt-10 bg-accent hover:bg-white text-primary font-bold py-4 px-8 w-full transition-colors uppercase tracking-widest text-sm flex justify-center items-center gap-2">
                <Phone size={16} /> Call For Reservation
              </button>
            </div>
          </motion.div>

          {/* Map (Placeholder using iframe for standard maps) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-[400px] lg:h-auto border border-accent/20 bg-base relative group"
          >
            {/* Simple static map placeholder as embedding actual dynamic map requires API key which isn't provided */}
            <div className="absolute inset-0 bg-gray-200">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.32452288005!2d88.26495147585097!3d22.535406085523098!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02772ce401daff%3A0xc6cb51724cc6ee02!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1719600000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(0.5)' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
