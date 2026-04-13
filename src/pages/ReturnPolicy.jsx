import { RotateCcw, Shield, CreditCard } from 'lucide-react';

export default function ReturnPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mb-10">
        <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">Customer Care</p>
        <h1 className="font-display text-4xl font-bold text-foreground mb-4">Return & Refund Policy</h1>
        <p className="text-muted-foreground leading-relaxed">
          We stand behind every product we sell. If you're not completely satisfied, we make returns easy and hassle-free.
        </p>
      </div>

      <div className="space-y-8">
        <div className="p-6 rounded-2xl border border-border bg-background">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <RotateCcw className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-semibold text-lg text-foreground">30-Day Free Returns</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We offer a <strong className="text-foreground">30-day hassle-free return policy</strong>. If you are not satisfied with your purchase for any reason, you can return it within 30 days of delivery for a full refund.
          </p>
          <ul className="space-y-2">
            {[
              'If your order is not shipped in a timely manner after payment, you may request a refund.',
              'If the product you receive does not meet your expectations, you may request a refund.',
              'In the event of a shipping delay beyond the estimated timeframe, you may request a refund or a replacement shipment.',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">{i + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-background">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-semibold text-lg text-foreground">Our Safeguards</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-3">
            We want you to shop with full confidence. Here's what we provide:
          </p>
          <ul className="space-y-2">
            {[
              'Quality guarantee on every product',
              'Fast tracked US shipping with instant tracking numbers',
              'Industry-leading encryption to protect your privacy',
              'US-based support team that replies within 24 hours',
              'Flexible return and refund policy — no hassle, just peace of mind',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-background">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-semibold text-lg text-foreground">Payment Protection</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            We have <strong className="text-foreground">credit card payment protection</strong>. If you find any issues with your order, you can appeal to your credit card provider for a refund. For orders paid via PayPal, PayPal offers buyer protection to safeguard your funds.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-accent/20 bg-accent/5">
          <p className="text-sm text-muted-foreground leading-relaxed">
            To initiate a return or for any questions, please <a href="/contact" className="text-accent hover:underline font-medium">contact our support team</a>. We respond within 24 hours and will make it right.
          </p>
        </div>
      </div>
    </div>
  );
}
