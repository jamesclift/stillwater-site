import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Calendar, Clock, Users, Gift, ArrowRight } from 'lucide-react';

const sessionTypes = [
  {
    name: '90-Minute Session',
    price: '$149',
    priceNote: 'per circuit',
    description: 'Perfect introduction to thermal wellness',
    features: [
      'Private thermal circuit',
      'Up to 4 guests',
      'Wood-burning sauna',
      'Cold plunge & transition tub',
      'Outdoor lounge area',
      'Tea & refreshments',
    ],
    popular: false,
  },
  {
    name: '120-Minute Session',
    price: '$189',
    priceNote: 'per circuit',
    description: 'Our most popular extended escape',
    features: [
      'Everything in 90-minute',
      'Additional relaxation time',
      'Extended sauna cycles',
      'Seasonal aromatherapy',
      'Private change hut',
      'Complimentary robes',
    ],
    popular: true,
  },
];

export default function Booking() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedSession, setSelectedSession] = useState(1);

  return (
    <section id="booking" className="py-24 md:py-32 bg-stone-100" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-forest-600 text-sm uppercase tracking-[0.2em] mb-4 font-medium">
            Reserve Your Experience
          </p>
          <h2 className="font-serif text-4xl md:text-display-sm text-stone-900 mb-6">
            Book Your Session
          </h2>
          <p className="text-stone-600 text-lg leading-relaxed">
            Choose your preferred session length and find the perfect time 
            to escape to Stillwater Thermal Sanctuary.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {sessionTypes.map((session, index) => (
            <motion.div
              key={session.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => setSelectedSession(index)}
              className={`relative bg-white rounded-3xl p-8 cursor-pointer transition-all duration-300 ${
                selectedSession === index
                  ? 'ring-2 ring-forest-600 shadow-soft-xl'
                  : 'shadow-soft hover:shadow-soft-lg'
              }`}
            >
              {session.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-forest-600 text-white text-xs font-medium px-4 py-1.5 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="font-serif text-2xl text-stone-900 mb-2">
                  {session.name}
                </h3>
                <p className="text-stone-500 text-sm mb-4">
                  {session.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="font-serif text-5xl text-stone-900">
                    {session.price}
                  </span>
                  <span className="text-stone-500 text-sm">
                    {session.priceNote}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {session.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-stone-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-forest-500 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-full font-medium transition-colors ${
                  selectedSession === index
                    ? 'bg-forest-600 text-white hover:bg-forest-700'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                Select This Session
              </button>
            </motion.div>
          ))}
        </div>

        {/* Quick Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16"
        >
          <div className="flex items-center gap-4 bg-white rounded-2xl p-4">
            <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-forest-600" />
            </div>
            <div>
              <p className="font-medium text-stone-900 text-sm">Open Daily</p>
              <p className="text-stone-500 text-xs">7 days a week</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white rounded-2xl p-4">
            <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center">
              <Clock className="w-6 h-6 text-forest-600" />
            </div>
            <div>
              <p className="font-medium text-stone-900 text-sm">9AM - 9PM</p>
              <p className="text-stone-500 text-xs">Multiple sessions daily</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white rounded-2xl p-4">
            <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-forest-600" />
            </div>
            <div>
              <p className="font-medium text-stone-900 text-sm">Up to 4 Guests</p>
              <p className="text-stone-500 text-xs">Per private circuit</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white rounded-2xl p-4">
            <div className="w-12 h-12 rounded-full bg-forest-100 flex items-center justify-center">
              <Gift className="w-6 h-6 text-forest-600" />
            </div>
            <div>
              <p className="font-medium text-stone-900 text-sm">Gift Cards</p>
              <p className="text-stone-500 text-xs">Available online</p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 px-10 py-5 bg-stone-900 text-white rounded-full font-medium hover:bg-stone-800 transition-colors group"
          >
            <span>Continue to Book Online</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <p className="text-stone-500 text-sm mt-4">
            Or call us at <a href="tel:+1234567890" className="text-forest-600 hover:underline">(123) 456-7890</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
