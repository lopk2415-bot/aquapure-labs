import { useState } from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const LIFESTYLE_IMAGE = 'https://media.base44.com/images/public/69dcf59d563399ed0e2bc9ff/f6d332186_generated_76907b9a.png';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('Thanks for subscribing! You\'ll receive pool care tips and exclusive offers.');
      setEmail('');
    }
  };

  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={LIFESTYLE_IMAGE} alt="Luxury infinity pool" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/85" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-3">Stay Updated</p>
        <h2 className="font-display text-3xl lg:text-4xl font-bold text-white mb-4">
          Pool Care Tips & Exclusive Offers
        </h2>
        <p className="text-white/60 max-w-lg mx-auto mb-8 leading-relaxed">
          Subscribe to receive expert pool maintenance guides, seasonal tips, and be the first 
          to know about our special promotions.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-12 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/40 flex-1"
          />
          <Button type="submit" className="h-12 px-6 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2">
            Subscribe
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </section>
  );
}
