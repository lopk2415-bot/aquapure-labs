import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const faqs = [
  {
    question: 'The item price is so low, is this a scam?',
    answer: 'To be honest, we have credit card payment protection. If you find any false shipments or other fraudulent activities on our part, you can appeal to the credit card center for a refund. We keep prices low by selling directly from our Florida warehouse with minimal overhead.',
  },
  {
    question: 'Where do you ship from?',
    answer: 'All orders are shipped from our warehouses located in Florida. Our warehouse is equipped with an efficient logistics system to ensure that your orders are processed and transported quickly and accurately.',
  },
  {
    question: 'How effective are your chlorine tablets?',
    answer: 'Our tablets contain 99% Trichloro-S-Triazinetrione with 90% available stabilized chlorine. We have been using this chlorine tablet consistently and have released over 90% chlorine during use, without any incidents of the swimming pool turning green.',
  },
  {
    question: 'How is the packaging and will they break during delivery?',
    answer: 'We use plastic tubes for packaging, usually 5 pieces per tube. Despite various bumps during transportation, we have not received any feedback about broken tablets. Our double-layered packaging ensures safe delivery.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Orders are typically processed within 1-2 business days. Delivery within the continental US takes 3-5 business days. You\'ll receive a tracking number once your order ships.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day hassle-free return policy. If the product doesn\'t meet your expectations, you may request a full refund. For orders paid via PayPal, PayPal offers additional buyer protection.',
  },
  {
    question: 'How many tablets do I need for my pool?',
    answer: 'The general rule is 1 tablet per 10,000 gallons of water per week. A 20,000-gallon pool needs 2 tablets, a 30,000-gallon pool needs 3, and so on. Our 50lb bucket contains approximately 100 tablets.',
  },
  {
    question: 'Are these compatible with my pool type?',
    answer: 'Yes! Our tablets are compatible with all pool types including gunite, vinyl, saltwater systems, above-ground pools, and hot tubs. They can be used in floaters, feeders, or skimmer baskets.',
  },
];

export default function FAQ() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <div className="text-center mb-16">
        <p className="text-accent text-sm font-semibold tracking-wider uppercase mb-2">FAQ</p>
        <h1 className="font-display text-3xl lg:text-5xl font-bold text-foreground mb-4">
          Frequently Asked Questions
        </h1>
        <p className="text-muted-foreground text-lg">
          Everything you need to know about our pool chemicals.
        </p>
      </div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-2xl px-5 overflow-hidden">
            <AccordionTrigger className="hover:no-underline font-semibold text-base py-5 text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent>
              <p className="pb-5 text-muted-foreground leading-relaxed">{faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="text-center mt-16 p-8 rounded-2xl bg-secondary/30 border border-border">
        <h3 className="font-display text-xl font-bold text-foreground mb-2">Still have questions?</h3>
        <p className="text-muted-foreground mb-6">Our support team is here to help.</p>
        <Link to="/contact">
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl font-semibold gap-2">
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
