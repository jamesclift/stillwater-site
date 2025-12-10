import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 md:py-32 bg-stone-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=80"
                alt="Peaceful spa environment"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-soft-xl max-w-xs"
            >
              <p className="font-serif text-xl text-stone-800 mb-2">
                "The ancient tradition of hot-cold therapy"
              </p>
              <p className="text-stone-500 text-sm">
                A natural extension of mind-body wellness
              </p>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pl-8"
          >
            <p className="text-forest-600 text-sm uppercase tracking-[0.2em] mb-4 font-medium">
              Our Philosophy
            </p>
            
            <h2 className="font-serif text-4xl md:text-display-sm text-stone-900 mb-6">
              Return to Your Elements
            </h2>

            <div className="space-y-6 text-stone-600 leading-relaxed">
              <p>
                Stillwater Thermal Sanctuary offers a calm pause from the modern world—
                a chance to reconnect with the ancient practice of contrast therapy 
                that has rejuvenated bodies and minds for centuries.
              </p>
              <p>
                Our private forest saunas and reviving cold plunge waters provide 
                more than relaxation. They offer transformation. Each session is 
                designed to help you find stillness, embrace the elements, and 
                return to yourself.
              </p>
              <p>
                Surrounded by towering conifers and the gentle sounds of nature, 
                our sanctuary provides the perfect setting for deep restoration 
                and mindful presence.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-8">
              <div>
                <p className="font-serif text-4xl text-forest-600">3</p>
                <p className="text-stone-500 text-sm mt-1">Private Circuits</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-forest-600">90+</p>
                <p className="text-stone-500 text-sm mt-1">Minute Sessions</p>
              </div>
              <div>
                <p className="font-serif text-4xl text-forest-600">100%</p>
                <p className="text-stone-500 text-sm mt-1">Natural Setting</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
