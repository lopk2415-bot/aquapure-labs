import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function ProductSpecs({ product }) {
  const specs = product.specs;
  const usage = product.usage_guide;

  if (!specs && !usage) return null;

  const specEntries = specs ? Object.entries(specs).filter(([, v]) => v) : [];

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-foreground mb-6">Product Details</h2>

      <Accordion type="multiple" defaultValue={['specs', 'usage']} className="space-y-3">
        {specEntries.length > 0 && (
          <AccordionItem value="specs" className="border border-border rounded-2xl px-5 overflow-hidden">
            <AccordionTrigger className="hover:no-underline font-semibold text-base py-5">
              Basic Information
            </AccordionTrigger>
            <AccordionContent>
              <div className="pb-5 space-y-3">
                {specEntries.map(([key, value]) => (
                  <div key={key} className="flex items-start justify-between py-2 border-b border-border last:border-0">
                    <span className="text-sm text-muted-foreground capitalize">{key.replace('_', ' ')}</span>
                    <span className="text-sm font-medium text-foreground text-right max-w-xs">{value}</span>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        {usage && usage.length > 0 && (
          <AccordionItem value="usage" className="border border-border rounded-2xl px-5 overflow-hidden">
            <AccordionTrigger className="hover:no-underline font-semibold text-base py-5">
              Pool Capacity & Usage
            </AccordionTrigger>
            <AccordionContent>
              <div className="pb-5">
                <p className="text-sm text-muted-foreground mb-4">
                  3-inch chlorine tabs per week:
                </p>
                <div className="space-y-2">
                  {usage.map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg bg-secondary/50">
                      <span className="text-sm text-foreground">{item.gallons}</span>
                      <span className="text-sm font-semibold text-accent">{item.tablets}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        )}

        <AccordionItem value="safety" className="border border-border rounded-2xl px-5 overflow-hidden">
          <AccordionTrigger className="hover:no-underline font-semibold text-base py-5">
            Safety & Compliance
          </AccordionTrigger>
          <AccordionContent>
            <div className="pb-5">
              <p className="text-sm text-muted-foreground leading-relaxed">
                As a responsible supplier of pool chemicals, we prioritize safety. 
                Please handle chlorine tablets with proper protective equipment. 
                Store in a cool, dry place away from direct sunlight and other chemicals.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
