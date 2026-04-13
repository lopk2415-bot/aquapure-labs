export function Textarea({ className = '', ...props }) {
  return (
    <textarea
      className={`flex min-h-28 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-ring ${className}`.trim()}
      {...props}
    />
  );
}
