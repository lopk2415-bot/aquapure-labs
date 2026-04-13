export function Accordion({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}

export function AccordionItem({ children, value, className = '' }) {
  return <div data-value={value} className={className}>{children}</div>;
}

export function AccordionTrigger({ children, className = '' }) {
  return (
    <div className={`flex w-full items-center justify-between py-4 text-left font-medium ${className}`.trim()}>
      <span>{children}</span>
      <span className="ml-4 text-muted-foreground">+</span>
    </div>
  );
}

export function AccordionContent({ children, className = '' }) {
  return <div className={`pb-4 text-sm text-muted-foreground ${className}`.trim()}>{children}</div>;
}
