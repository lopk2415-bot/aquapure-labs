import { Link } from 'react-router-dom';

export default function PageNotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="font-display text-4xl font-bold text-foreground">Page not found</h1>
      <p className="mt-3 text-muted-foreground">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-6 rounded-xl bg-primary px-4 py-2 text-primary-foreground">Return home</Link>
    </div>
  );
}
