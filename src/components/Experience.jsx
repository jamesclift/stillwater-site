import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Flame, Droplets, Wind, Coffee } from 'lucide-react';

const steps = [
  {
    icon: Wind,
    title: 'Outdoor Shower',
    description: 'Begin your journey with an invigorating outdoor shower, preparing your body for the thermal experience ahead.',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: Flame,
    title: 'Wood-Burning Sauna',
    description: 'Step into our authentic wood-burning sauna, where temperatures of 80-100°C envelop you in gentle, penetrating heat.',
    image: 'https://images.unsplash.com/photo-1612522211977-a89cb5bff9f1?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: Droplets,
    title: 'Cold Plunge',
    description: 'Embrace the exhilarating cold plunge at 4-10°C, awakening your senses and boosting circulation.',
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: Coffee,
    title: 'Rest & Repeat',
    description: 'Unwind in our cozy outdoor lounge beside the fire, sipping herbal tea before your next cycle.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 md:py-32 bg-stone-100" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-forest-600 text-sm uppercase tracking-[0.2em] mb-4 font-medium">
            The Stillwater Experience
          </p>
          <h2 className="font-serif text-4xl md:text-display-sm text-stone-900 mb-6">
            Your Journey Through Heat & Cold
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            Move through a self-guided thermal circuit designed to restore balance, 
            energize your body, and quiet the mind.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-stone-900/20 to-transparent" />
                
                {/* Step Number */}
                <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-white font-serif text-lg">{index + 1}</span>
                </div>

                {/* Icon */}
                <div className="absolute bottom-4 left-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                    <step.icon className="w-6 h-6 text-forest-600" />
                  </div>
                </div>
              </div>

              <h3 className="font-serif text-xl text-stone-900 mb-2">
                {step.title}
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Session Options */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 bg-white rounded-3xl p-8 md:p-12 shadow-soft"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-stone-900 mb-4">
                Choose Your Session
              </h3>
              <p className="text-stone-600 mb-6">
                Whether you seek a focused retreat or an extended escape, 
                we offer flexible session lengths to suit your needs.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-stone-700">
                  <span className="w-2 h-2 rounded-full bg-forest-500" />
                  <span><strong>90-Minute Session</strong> — Perfect for first-timers</span>
                </li>
                <li className="flex items-center gap-3 text-stone-700">
                  <span className="w-2 h-2 rounded-full bg-forest-500" />
                  <span><strong>120-Minute Session</strong> — Our most popular choice</span>
                </li>
                <li className="flex items-center gap-3 text-stone-700">
                  <span className="w-2 h-2 rounded-full bg-forest-500" />
                  <span><strong>Private Groups</strong> — Up to 4 guests per circuit</span>
                </li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end">
              <a
                href="#booking"
                className="px-8 py-4 bg-forest-600 text-white rounded-full font-medium hover:bg-forest-700 transition-colors text-center"
              >
                Book 90 Minutes
              </a>
              <a
                href="#booking"
                className="px-8 py-4 bg-stone-900 text-white rounded-full font-medium hover:bg-stone-800 transition-colors text-center"
              >
                Book 120 Minutes
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
