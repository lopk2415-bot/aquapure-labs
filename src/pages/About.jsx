import { Beaker, Users, Award, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const DISSOLVING_IMAGE = 'https://media.base44.com/images/public/69dcf59d563399ed0e2bc9ff/fa3daa723_generated_23db7d1c.png';
const TABLETS_IMAGE = 'https://media.base44.com/images/public/69dcf59d563399ed0e2bc9ff/ca598e844_generated_1b21bfb7.png';

const stats = [
  { value: '50,000+', label: 'Pools Treated Monthly' },
  { value: '99%', label: 'Active Ingredient Purity' },
  { value: '4.85', label: 'Customer Rating' },
  { value: 'FL', label: 'Shipped from Florida' },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-3">About CRYSTALTAB</p>
            <h1 className="font-display text-3xl lg:text-5xl font-bold text-foreground mb-6">
              The Science of Crystal Clear Water
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We're a team of pool chemistry experts based in Florida, dedicated to providing 
              the highest quality chlorine tablets at honest prices. Our mission is simple: 
              make professional-grade pool care accessible to every pool owner.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl lg:text-4xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">Our Story</p>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                Born from a Passion for Precision
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  CRYSTALTAB was founded with a clear vision: to deliver pharmaceutical-grade pool 
                chemicals without the inflated markup of brand names. Our 3-inch stabilized 
                  chlorine tablets use 99% Trichloro-S-Triazinetrione with 90% available chlorine — 
                  the highest concentration available on the market.
                </p>
                <p>
                  Every batch is tested for purity, dissolution rate, and chlorine stability. 
                  Our tablets dissolve slowly and evenly over 7-8 days, ensuring your pool maintains 
                  consistent sanitation without the spikes and crashes of lower-quality alternatives.
                </p>
                <p>
                  Shipped directly from our Florida warehouse, your order arrives in 3-5 business 
                  days with full tracking — and our 30-day return policy means you can buy with complete confidence.
                </p>
              </div>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <img src={DISSOLVING_IMAGE} alt="Tablet dissolving in water" className="w-full h-80 lg:h-[450px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <img src={TABLETS_IMAGE} alt="Chlorine tablets arranged" className="w-full h-80 lg:h-[450px] object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">Our Promise</p>
              <h2 className="font-display text-3xl font-bold text-foreground mb-8">What Sets Us Apart</h2>
              <div className="space-y-6">
                {[
                  { icon: Beaker, title: 'Highest Purity', desc: '99% active ingredients, 90% available stabilized chlorine — no fillers, no compromises.' },
                  { icon: MapPin, title: 'Florida Based', desc: 'All orders ship from our Florida warehouse for fast, reliable delivery across the US.' },
                  { icon: Award, title: 'Quality Tested', desc: 'Every batch undergoes rigorous testing for dissolution rate, purity, and chlorine stability.' },
                  { icon: Users, title: 'Real Support', desc: 'US-based customer support team that responds within 24 hours. We stand behind every product.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
