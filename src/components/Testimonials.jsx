import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Vancouver, BC',
    rating: 5,
    text: 'An absolutely magical experience. The private setting made it feel like we had our own little piece of paradise. The contrast between the sauna heat and cold plunge was invigorating. We\'ll definitely be back.',
    date: 'November 2024',
  },
  {
    name: 'James & Lisa K.',
    location: 'Seattle, WA',
    rating: 5,
    text: 'We came for our anniversary and it exceeded all expectations. The attention to detail, from the tea selection to the plush robes, made us feel truly pampered. The forest setting is breathtaking.',
    date: 'October 2024',
  },
  {
    name: 'Michael T.',
    location: 'Portland, OR',
    rating: 5,
    text: 'As someone who\'s visited thermal spas around the world, Stillwater stands out for its intimate atmosphere and connection to nature. The wood-burning sauna is authentic and the cold plunge is refreshingly pure.',
    date: 'September 2024',
  },
  {
    name: 'Emma R.',
    location: 'Victoria, BC',
    rating: 5,
    text: 'I brought my mom here for Mother\'s Day and it was the perfect gift. The staff was incredibly welcoming, and the whole experience felt like a beautiful escape from everyday life.',
    date: 'May 2024',
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-warm-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-forest-600 text-sm uppercase tracking-[0.2em] mb-4 font-medium">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl md:text-display-sm text-stone-900 mb-6">
            Words From Our Guests
          </h2>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-soft-lg">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-12 h-12 bg-forest-600 rounded-full flex items-center justify-center">
              <Quote className="w-6 h-6 text-white" />
            </div>

            {/* Navigation Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 hidden md:block">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-white shadow-soft-lg flex items-center justify-center text-stone-400 hover:text-stone-900 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 hidden md:block">
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-white shadow-soft-lg flex items-center justify-center text-stone-400 hover:text-stone-900 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-warm-400 text-warm-400" />
                ))}
              </div>

              {/* Quote Text */}
              <blockquote className="font-serif text-2xl md:text-3xl text-stone-800 leading-relaxed mb-8">
                "{testimonials[currentIndex].text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-stone-900">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-stone-500 text-sm">
                    {testimonials[currentIndex].location}
                  </p>
                </div>
                <p className="text-stone-400 text-sm">
                  {testimonials[currentIndex].date}
                </p>
              </div>
            </motion.div>

            {/* Mobile Navigation */}
            <div className="flex justify-center gap-4 mt-8 md:hidden">
              <button
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-600"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'w-8 bg-forest-600'
                      : 'bg-stone-300 hover:bg-stone-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Featured In */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-stone-400 text-sm uppercase tracking-widest mb-8">
            Featured In
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50">
            <span className="font-serif text-2xl text-stone-600">Wellness Weekly</span>
            <span className="font-serif text-2xl text-stone-600">Travel & Leisure</span>
            <span className="font-serif text-2xl text-stone-600">Local Living</span>
            <span className="font-serif text-2xl text-stone-600">Retreat Magazine</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
