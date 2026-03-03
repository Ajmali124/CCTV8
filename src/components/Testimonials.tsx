import { Star } from 'lucide-react';
import { motion } from 'motion/react';

const testimonials = [
  {
    "name": "Imran Malik",
    "role": "Textile Mill Owner",
    "text": "Dahua CCTV Store installed 24 HD cameras across our mill. Outstanding picture quality and the after-sales support is great.",
    "rating": 5
  },
  {
    "name": "Maryam Noor",
    "role": "Daycare Director",
    "text": "Parents love the live CCTV access that Dahua CCTV Store set up at our daycare. Professional, safe, and reliable installation.",
    "rating": 5
  },
  {
    "name": "Hassan Ali",
    "role": "Electronics Dealer",
    "text": "Top-notch work by Dahua CCTV Store! They rewired our entire security infrastructure and it now runs flawlessly.",
    "rating": 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 lg:py-32 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12 lg:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-display font-medium tracking-tight mb-6 text-gray-900"
          >
            What Our Clients Say
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-500 max-w-2xl mx-auto text-lg"
          >
            Trusted by homes, clinics, factories, and retail stores across Lahore.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="p-8 rounded-3xl bg-gray-50 border-gray-200 hover:border-[#D97706]/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6 text-[15px]">"{ t.text }"</p>
              <footer className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D97706]/10 flex items-center justify-center text-[#D97706] font-bold text-sm" aria-hidden="true">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <cite className="not-italic text-gray-900 font-medium text-sm block">{t.name}</cite>
                  <span className="text-gray-400 text-xs">{t.role}</span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
