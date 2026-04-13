import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const HERO_IMAGE = 'https://media.base44.com/images/public/69dcf59d563399ed0e2bc9ff/91cdc8b5a_generated_ab446dee.png';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE}
          alt="Chlorine tablet macro photography"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 border border-accent/30 mb-8">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-accent text-sm font-medium">Scientific-Grade Formula</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
              Crystal Clear
              <br />
              <span className="text-accent">Pool Water</span>
              <br />
              Guaranteed
            </h1>

            <p className="mt-6 text-lg text-white/70 max-w-lg leading-relaxed">
              99% Trichloro-S-Triazinetrione formula with 90% available stabilized chlorine. 
              Professional-grade tablets that dissolve slowly for up to 8 days of protection.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/shop">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 h-14 px-8 rounded-xl font-semibold text-base gap-2 group">
                  Shop Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-xl font-semibold text-base border-white/20 text-white hover:bg-white/10 hover:text-white">
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="relative bg-white/10 backdrop-blur-md border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Truck, label: 'Free U.S. Shipping', sub: 'From Florida warehouse' },
              { icon: Shield, label: 'Secure Checkout', sub: 'Credit card protection' },
              { icon: RotateCcw, label: '30-Day Returns', sub: 'Hassle-free guarantee' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{item.label}</p>
                  <p className="text-white/50 text-xs">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
