import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl mb-6">The Studio</h2>
            <p className="font-inter text-slate-600 leading-relaxed mb-6">
              Royal Stead is an architectural and real estate studio dedicated to redefining modern living through algorithmic precision and visionary design. We blend cutting-edge technology with timeless aesthetics to create spaces that inspire.
            </p>
            <p className="font-inter text-slate-600 leading-relaxed mb-8">
              Our approach combines sustainable practices, innovative materials, and a deep understanding of human behavior to craft environments that not only look exceptional but function seamlessly.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="font-playfair text-4xl text-slate-900">50+</p>
                <p className="text-xs uppercase tracking-widest opacity-60 mt-1">Projects Completed</p>
              </div>
              <div>
                <p className="font-playfair text-4xl text-slate-900">15+</p>
                <p className="text-xs uppercase tracking-widest opacity-60 mt-1">Years Experience</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-slate-200 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069&auto=format&fit=crop" 
                alt="Studio interior" 
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-slate-900 p-6 flex flex-col justify-end">
              <p className="font-playfair text-white text-2xl">Est. 2009</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
