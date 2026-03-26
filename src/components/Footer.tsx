export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-playfair text-2xl font-bold tracking-tighter mb-4">ROYAL STEAD.</h3>
            <p className="font-inter text-sm text-slate-400 leading-relaxed">
              Architectural excellence and real estate innovation. 
              Redefining modern living through visionary design.
            </p>
          </div>
          
          <div>
            <h4 className="font-inter text-xs uppercase tracking-widest opacity-60 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#projects" className="font-inter text-sm hover:opacity-50 transition">Projects</a></li>
              <li><a href="#about" className="font-inter text-sm hover:opacity-50 transition">Studio</a></li>
              <li><a href="#contact" className="font-inter text-sm hover:opacity-50 transition">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-inter text-xs uppercase tracking-widest opacity-60 mb-4">Connect</h4>
            <ul className="space-y-2">
              <li><a href="#" className="font-inter text-sm hover:opacity-50 transition">Instagram</a></li>
              <li><a href="#" className="font-inter text-sm hover:opacity-50 transition">LinkedIn</a></li>
              <li><a href="#" className="font-inter text-sm hover:opacity-50 transition">Behance</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-inter text-xs text-slate-500">
            © 2024 Royal Stead. All rights reserved.
          </p>
          <p className="font-inter text-xs text-slate-500">
            Designed with precision & purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}
