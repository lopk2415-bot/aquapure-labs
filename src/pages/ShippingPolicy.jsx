import { Truck, Clock, MapPin, Package } from 'lucide-react';

export default function ShippingPolicy() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="mb-10">
        <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">Customer Care</p>
        <h1 className="font-display text-4xl font-bold text-foreground mb-4">Shipping Policy</h1>
        <p className="text-muted-foreground leading-relaxed">
          We want your order to arrive as quickly and safely as possible. Here's everything you need to know about our shipping process.
        </p>
      </div>

      <div className="space-y-8">
        <div className="p-6 rounded-2xl border border-border bg-background">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Truck className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-semibold text-lg text-foreground">Free Shipping</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            We offer <strong className="text-foreground">free shipping on all orders</strong> within the United States. The price shown at checkout includes all taxes and shipping costs — no hidden fees.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-background">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-semibold text-lg text-foreground">Where We Ship From</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            All orders are shipped from our warehouse located in <strong className="text-foreground">Florida, United States</strong>. Our warehouse is equipped with an efficient logistics system to ensure that your orders are processed and transported quickly and accurately.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-background">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-semibold text-lg text-foreground">Delivery Timeframe</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Orders are typically delivered within <strong className="text-foreground">3–5 business days</strong> after dispatch. You will receive a tracking number as soon as your order is shipped.
          </p>
          <div className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: 'Order Placed', sub: 'Day 0' },
              { label: 'Order Dispatched', sub: 'Day 1–2' },
              { label: 'Delivered', sub: 'Day 3–5' },
            ].map((step) => (
              <div key={step.label} className="p-3 rounded-xl bg-secondary/50">
                <p className="text-xs font-semibold text-foreground">{step.label}</p>
                <p className="text-xs text-muted-foreground mt-1">{step.sub}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-border bg-background">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Package className="w-5 h-5 text-accent" />
            </div>
            <h2 className="font-semibold text-lg text-foreground">Tracking & Delays</h2>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            It is possible that we cannot update express delivery information immediately. In this case, please wait — tracking will be updated within <strong className="text-foreground">48 hours</strong>. If your order is not shipped in a timely manner after payment, you may request a full refund.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-accent/20 bg-accent/5">
          <p className="text-sm text-muted-foreground leading-relaxed">
            For any shipping questions or concerns, please <a href="/contact" className="text-accent hover:underline font-medium">contact our support team</a>. We respond within 24 hours.
          </p>
        </div>
      </div>
    </div>
  );
}
