import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TreePine, Users, Clock, Leaf, Sparkles, Heart } from 'lucide-react';

const features = [
  {
    icon: TreePine,
    title: 'Private Forest Setting',
    description: 'Each circuit is nestled within its own secluded area, surrounded by towering conifers and natural beauty.',
  },
  {
    icon: Users,
    title: 'Intimate Gatherings',
    description: 'Perfect for couples, friends, or solo retreats. Each unit accommodates up to 4 guests for an intimate experience.',
  },
  {
    icon: Clock,
    title: 'Flexible Sessions',
    description: 'Choose between 90 or 120-minute sessions, with the freedom to move through the circuit at your own pace.',
  },
  {
    icon: Leaf,
    title: 'Eco-Conscious Design',
    description: 'Our prefabricated units minimize environmental impact, using natural spring water from our own aquifer.',
  },
  {
    icon: Sparkles,
    title: 'Premium Amenities',
    description: 'Enjoy a private change hut with vanity, personal tea bar, plush robes, and all essentials provided.',
  },
  {
    icon: Heart,
    title: 'Wellness Benefits',
    description: 'Experience improved circulation, reduced stress, muscle recovery, better sleep, and boosted immunity.',
  },
];

export default function Features() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className="py-24 md:py-32 bg-forest-800 relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.828-1.415 1.415L51.8 0h2.827zM5.373 0l-.83.828L5.96 2.243 8.2 0H5.374zM48.97 0l3.657 3.657-1.414 1.414L46.143 0h2.828zM11.03 0L7.372 3.657 8.787 5.07 13.857 0H11.03zm32.284 0L49.8 6.485 48.384 7.9l-7.9-7.9h2.83zM16.686 0L10.2 6.485 11.616 7.9l7.9-7.9h-2.83zM22.344 0L13.858 8.485 15.272 9.9l9.9-9.9h-2.83zM32 0l-3.486 3.485-1.414 1.415L32 0zm-6.485 0L17.03 8.485 18.444 9.9l9.9-9.9h-2.83zm-6 0l-9.9 9.9 1.415 1.414 9.9-9.9h-2.83z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-forest-300 text-sm uppercase tracking-[0.2em] mb-4 font-medium">
            Why Stillwater
          </p>
          <h2 className="font-serif text-4xl md:text-display-sm text-white mb-6">
            Crafted for Serenity
          </h2>
          <p className="text-forest-200 text-lg leading-relaxed">
            Every detail of our sanctuary has been thoughtfully designed 
            to provide the ultimate thermal wellness experience.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-forest-500/20 flex items-center justify-center mb-6 group-hover:bg-forest-500/30 transition-colors">
                <feature.icon className="w-7 h-7 text-forest-300" />
              </div>
              <h3 className="font-serif text-xl text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-forest-200 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <p className="text-forest-200 mb-6">
            Perfect for anniversaries, birthdays, corporate retreats, or a peaceful solo escape.
          </p>
          <a
            href="#booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-forest-800 rounded-full font-medium hover:bg-forest-100 transition-colors"
          >
            Reserve Your Private Circuit
          </a>
        </motion.div>
      </div>
    </section>
  );
}
