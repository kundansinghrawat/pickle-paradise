import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🥒</span>
              <div>
                <span className="text-xl font-black text-white">Pickle</span>
                <span className="text-xl font-black text-primary">Paradise</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              India's premier destination for authentic, handcrafted pickles from every corner of the country. Pure ingredients. Zero compromise.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: '#', label: 'Instagram' },
                { icon: Facebook,  href: '#', label: 'Facebook' },
                { icon: Twitter,   href: '#', label: 'Twitter' },
                { icon: Youtube,   href: '#', label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-primary hover:bg-gray-700 transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Shop All Pickles', to: '/products' },
                { label: 'Mango Pickles', to: '/products?cat=mango' },
                { label: 'Regional Specials', to: '/products?cat=regional' },
                { label: 'Bestsellers', to: '/products?sort=rating' },
                { label: 'Gift Hampers', to: '/products' },
                { label: 'Bulk / Corporate Orders', to: '/products' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'My Account', to: '/profile' },
                { label: 'Track Order', to: '/profile?tab=orders' },
                { label: 'Return & Refund Policy', to: '/' },
                { label: 'Shipping Policy', to: '/' },
                { label: 'FAQ', to: '/' },
                { label: 'Privacy Policy', to: '/' },
                { label: 'Terms & Conditions', to: '/' },
              ].map(l => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <p className="text-white font-medium">Pickle Paradise India Pvt. Ltd.</p>
                  <p>Khari Baoli Market, Chandni Chowk,</p>
                  <p>Old Delhi – 110006</p>
                  <p>Delhi, India</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <a href="tel:+911140000000" className="text-sm text-gray-400 hover:text-white transition-colors">
                  +91 11 4000 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <a href="mailto:hello@pickleparadise.in" className="text-sm text-gray-400 hover:text-white transition-colors">
                  hello@pickleparadise.in
                </a>
              </li>
            </ul>

            {/* Trust Badges */}
            <div className="mt-5 pt-5 border-t border-gray-800">
              <p className="text-xs text-gray-500 mb-3">Secure Payments</p>
              <div className="flex flex-wrap gap-2">
                {['UPI', 'Visa', 'Mastercard', 'NetBanking', 'Wallet'].map(p => (
                  <span key={p} className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded-md font-medium">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FSSAI + Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>FSSAI Lic. No.: 10025999000123</span>
            <span className="hidden sm:inline">|</span>
            <span>GSTIN: 07AABCP1234F1Z5</span>
          </div>
          <p className="text-xs text-gray-500">
            © {year} Pickle Paradise India Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
