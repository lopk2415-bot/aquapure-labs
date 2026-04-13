export function Input({ className = '', ...props }) {
  return (
    <input
      className={`flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none ring-0 placeholder:text-muted-foreground focus:border-ring ${className}`.trim()}
      {...props}
    />
  );
}
