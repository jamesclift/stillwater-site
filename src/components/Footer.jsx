import { motion } from 'framer-motion';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  experience: [
    { name: 'The Experience', href: '#experience' },
    { name: 'Features', href: '#features' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
  ],
  booking: [
    { name: 'Book a Session', href: '#booking' },
    { name: 'Gift Certificates', href: '#' },
    { name: 'Group Bookings', href: '#' },
    { name: 'Membership', href: '#' },
  ],
  info: [
    { name: 'About Us', href: '#' },
    { name: 'Getting Here', href: '#' },
    { name: 'FAQs', href: '#' },
    { name: 'Contact', href: '#contact' },
  ],
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-3xl mb-3">
                Take Me Back to Stillwater
              </h3>
              <p className="text-stone-400">
                Join our newsletter for updates, seasonal offerings, and wellness inspiration.
              </p>
            </div>
            <div>
              <form className="flex gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 bg-white/10 border border-white/20 rounded-full text-white placeholder-stone-500 focus:outline-none focus:border-forest-500 transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-forest-600 text-white rounded-full font-medium hover:bg-forest-500 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <a href="#" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-forest-600 flex items-center justify-center">
                <span className="text-white text-lg">🌿</span>
              </div>
              <span className="font-serif text-xl">Stillwater</span>
            </a>
            <p className="text-stone-400 text-sm leading-relaxed mb-6">
              Private thermal sanctuary offering wood-burning saunas and 
              cold plunge experiences in a serene forest setting.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-4">
              Experience
            </h4>
            <ul className="space-y-3">
              {footerLinks.experience.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-stone-400 text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-4">
              Booking
            </h4>
            <ul className="space-y-3">
              {footerLinks.booking.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-stone-400 text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-4">
              Information
            </h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-stone-400 text-sm hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-medium text-sm uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-3 text-stone-400 text-sm hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>(123) 456-7890</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@stillwater.com"
                  className="flex items-center gap-3 text-stone-400 text-sm hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>hello@stillwater.com</span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="flex items-start gap-3 text-stone-400 text-sm hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>123 Forest Lane<br />Nature Valley, BC</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-stone-500 text-sm">
            <p>© 2024 Stillwater Thermal Sanctuary. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
