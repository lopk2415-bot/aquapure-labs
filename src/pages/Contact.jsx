import { useState } from 'react';
import { Mail, MapPin, Clock, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise(r => setTimeout(r, 1000));
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setForm({ name: '', email: '', subject: '', message: '' });
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">Contact Us</p>
        <h1 className="font-display text-3xl lg:text-5xl font-bold text-foreground mb-4">
          Get In Touch
        </h1>
        <p className="text-muted-foreground text-lg">
          Have a question about our products or need pool care advice? We're here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          {[
            { icon: Mail, title: 'Email', detail: 'support@crystaltab.com', sub: 'We reply within 24 hours' },
            { icon: MapPin, title: 'Warehouse', detail: 'Florida, USA', sub: 'Free shipping nationwide' },
            { icon: Clock, title: 'Support Hours', detail: 'Mon - Fri, 9am - 5pm PST', sub: 'Weekend email monitored' },
          ].map((item) => (
            <div key={item.title} className="flex gap-4 p-5 rounded-2xl border border-border bg-background">
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">{item.title}</h3>
                <p className="text-foreground text-sm mt-1">{item.detail}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="p-6 lg:p-8 rounded-2xl border border-border bg-background space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="name" className="text-sm font-medium mb-2 block">Name</Label>
                <Input
                  id="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                  placeholder="Your name"
                />
              </div>
              <div>
                <Label htmlFor="email" className="text-sm font-medium mb-2 block">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="h-12 rounded-xl"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="subject" className="text-sm font-medium mb-2 block">Subject</Label>
              <Input
                id="subject"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required
                className="h-12 rounded-xl"
                placeholder="How can we help?"
              />
            </div>
            <div>
              <Label htmlFor="message" className="text-sm font-medium mb-2 block">Message</Label>
              <Textarea
                id="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                rows={5}
                className="rounded-xl resize-none"
                placeholder="Tell us more..."
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="h-12 px-8 rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 font-semibold gap-2"
            >
              {loading ? 'Sending...' : 'Send Message'}
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
