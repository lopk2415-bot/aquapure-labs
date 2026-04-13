import { Beaker, Clock, Shield, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';

const POOL_IMAGE = 'https://media.base44.com/images/public/69dcf59d563399ed0e2bc9ff/51dace24b_generated_dc3b371c.png';

const features = [
  {
    icon: Beaker,
    title: 'Powerful Formula',
    description: '99% Trichloro-S-Triazinetrione with 90% available stabilized chlorine for maximum sanitization.',
  },
  {
    icon: Clock,
    title: 'Long Lasting',
    description: '3-inch tablets dissolve slowly over 7-8 days, providing consistent chlorine release.',
  },
  {
    icon: Shield,
    title: 'Universal Compatibility',
    description: 'Works with all pool types — gunite, vinyl, saltwater, above-ground, and hot tubs.',
  },
  {
    icon: Droplets,
    title: 'Crystal Clear Results',
    description: 'Maintain pristine water clarity all season long with our scientifically formulated tablets.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <img
                src={POOL_IMAGE}
                alt="Pristine pool aerial view"
                className="w-full h-80 lg:h-[480px] object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-4 sm:right-8 bg-background rounded-2xl p-5 shadow-xl border border-border">
              <p className="text-3xl font-bold text-foreground">50,000+</p>
              <p className="text-sm text-muted-foreground mt-1">Pools treated monthly</p>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">Why Choose Us</p>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Science Meets Clarity
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              We understand the chemistry of clean water. Our premium chlorine tablets are engineered 
              for slow, consistent dissolution — giving your pool the professional-grade treatment it deserves.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="group"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
