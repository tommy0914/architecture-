import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState<
    | { state: 'idle' }
    | { state: 'sending' }
    | { state: 'success'; message: string }
    | { state: 'error'; message: string }
  >({ state: 'idle' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ state: 'sending' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok: true }
        | { ok: false; error?: string }
        | null;

      if (!res.ok || !data || ('ok' in data && data.ok === false)) {
        const message =
          (data && 'error' in data && data.error) ||
          'Something went wrong. Please try again.';
        setStatus({ state: 'error', message });
        return;
      }

      setStatus({
        state: 'success',
        message: 'Thank you—your message has been sent. We’ll get back to you soon.',
      });
      setFormData({ name: '', email: '', message: '' });
    } catch {
      setStatus({
        state: 'error',
        message: 'Network error. Please check your connection and try again.',
      });
    }
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl mb-6">Let's Create Together</h2>
            <p className="font-inter text-slate-400 leading-relaxed mb-8">
              Ready to bring your vision to life? We'd love to hear about your project. 
              Whether it's a residential development, commercial space, or urban planning initiative, 
              let's discuss how we can transform your ideas into reality.
            </p>
            
            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest opacity-60 mb-1">Location</p>
                <p className="font-playfair text-lg">Ogbomoso, Nigeria</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest opacity-60 mb-1">Email</p>
                <p className="font-playfair text-lg">hello@royalstead.com</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest opacity-60 mb-1">Phone</p>
                <p className="font-playfair text-lg">+234 800 ROYAL STEAD</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  disabled={status.state === 'sending'}
                  className="w-full bg-transparent border-b border-slate-700 py-4 font-inter text-white placeholder-slate-500 focus:outline-none focus:border-white transition-colors"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  disabled={status.state === 'sending'}
                  className="w-full bg-transparent border-b border-slate-700 py-4 font-inter text-white placeholder-slate-500 focus:outline-none focus:border-white transition-colors"
                />
              </div>
              <div>
                <textarea
                  placeholder="Tell us about your project"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={4}
                  disabled={status.state === 'sending'}
                  className="w-full bg-transparent border-b border-slate-700 py-4 font-inter text-white placeholder-slate-500 focus:outline-none focus:border-white transition-colors resize-none"
                />
              </div>

              {status.state === 'success' && (
                <p className="font-inter text-sm text-emerald-300">{status.message}</p>
              )}
              {status.state === 'error' && (
                <p className="font-inter text-sm text-rose-300">{status.message}</p>
              )}

              <button
                type="submit"
                disabled={status.state === 'sending'}
                className="group relative px-8 py-4 bg-white text-slate-900 font-inter uppercase tracking-widest text-xs font-semibold hover:bg-slate-200 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
              >
                {status.state === 'sending' ? 'Sending…' : 'Send Message'}
                <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all">→</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
