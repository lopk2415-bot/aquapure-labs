import { Link } from 'react-router-dom';
import { Droplets, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Waterline Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-accent/20 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-accent" />
              </div>
              <span className="font-display text-xl font-semibold tracking-tight">CRYSTALTAB</span>
            </div>
            <p className="text-primary-foreground/60 text-sm leading-relaxed max-w-xs">
              Premium pool chemicals engineered for crystal-clear water. 
              Scientific-grade formulas trusted by thousands of pool owners.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-5 text-primary-foreground/80">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Shop All', path: '/shop' },
                { label: 'About Us', path: '/about' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/50 hover:text-accent text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-5 text-primary-foreground/80">
              Customer Care
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Shipping Policy', path: '/shipping-policy' },
                { label: 'Return Policy', path: '/return-policy' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Contact Us', path: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-primary-foreground/50 hover:text-accent text-sm transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-5 text-primary-foreground/80">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-primary-foreground/50 text-sm">support@crystaltab.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span className="text-primary-foreground/50 text-sm">Ships from Florida, USA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/40 text-sm">
              © {new Date().getFullYear()} CRYSTALTAB. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-primary-foreground/40 text-xs">Visa</span>
              <span className="text-primary-foreground/40 text-xs">Mastercard</span>
              <span className="text-primary-foreground/40 text-xs">PayPal</span>
              <span className="text-primary-foreground/40 text-xs">Amex</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
