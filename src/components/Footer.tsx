import { Facebook, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t border-accent/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          <div className="md:col-span-1">
            <div className="mb-6 flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="Beresta Logo" 
                className="w-12 h-12 object-contain rounded-full shadow-md border border-accent/30"
                onError={(e) => {
                  // Fallback to SVG if logo.png is not uploaded yet
                  (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%235A0F1D' rx='50'/%3E%3Ccircle cx='50' cy='50' r='45' fill='none' stroke='%23D4AF37' stroke-width='2' stroke-dasharray='2 4'/%3E%3Ccircle cx='50' cy='50' r='40' fill='none' stroke='%23D4AF37' stroke-width='1'/%3E%3Ctext x='50' y='65' font-family='Georgia, serif' font-size='40' fill='%23D4AF37' text-anchor='middle'%3EB%3C/text%3E%3C/svg%3E";
                }}
              />
              <div className="flex flex-col items-start">
                 <span className="text-xl font-bold tracking-tight font-playfair text-white">BERESTA <span className="text-accent">BIRIYANI</span></span>
                 <div className="text-[10px] tracking-[0.2em] uppercase mt-1 opacity-70">The Legacy built</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
               Experiencing the authentic flavors of Kolkata's royal Mughlai heritage, crafted with passion and served with love.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors border border-white/10">
                <Facebook size={18} />
              </a>
              <a href="https://www.instagram.com/berestabiriyani/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors border border-white/10">
                <Instagram size={18} />
              </a>
              <a href="https://wa.me/6289582145" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary border border-white/10 transition-colors">
                 <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-playfair font-bold mb-6 text-white tracking-wide">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-white/60 hover:text-accent disabled text-sm transition-colors">Home</a></li>
              <li><a href="#about" className="text-white/60 hover:text-accent disabled text-sm transition-colors">Our Story</a></li>
              <li><a href="#menu" className="text-white/60 hover:text-accent text-sm transition-colors">Menu</a></li>
              <li><a href="#contact" className="text-white/60 hover:text-accent text-sm transition-colors">Location</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-playfair font-bold mb-6 text-white tracking-wide">Legal</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/60 hover:text-accent disabled text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-accent disabled text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-white/60 hover:text-accent text-sm transition-colors">Refund Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-accent text-sm transition-colors">FSSAI License</a></li>
            </ul>
          </div>

          <div>
             <h4 className="text-lg font-playfair font-bold mb-6 text-white tracking-wide">Newsletter</h4>
             <p className="text-white/60 text-sm mb-4">Subscribe for exclusive offers and heritage receipts.</p>
             <form className="flex" onSubmit={e => e.preventDefault()}>
               <input 
                 type="email" 
                 placeholder="Your Email" 
                 className="bg-white/5 border border-white/10 px-4 py-2 text-sm text-white w-full focus:outline-none focus:border-accent rounded-l-md"
               />
               <button className="gold-gradient text-primary px-4 font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all rounded-r-md">
                 JOIN
               </button>
             </form>
          </div>

        </div>
        
        <div className="border-t border-accent/30 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/60 uppercase tracking-[0.2em]">
          <p>
            &copy; 2026 Beresta Biriyani. Crafted with Passion.
          </p>
          <div className="flex gap-8">
            <a href="https://www.instagram.com/berestabiriyani/" target="_blank" rel="noopener noreferrer" className="hover:text-accent">Instagram</a>
            <a href="#" className="hover:text-accent">Facebook</a>
            <a href="https://wa.me/6289582145" target="_blank" rel="noopener noreferrer" className="hover:text-accent">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
