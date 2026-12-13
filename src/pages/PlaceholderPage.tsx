import { Link } from 'react-router-dom';

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-display text-4xl font-semibold">{title}</h1>
      <p className="mt-4 text-ink-500">
        This section is next in line. The full catalogue is already live.
      </p>
      <Link to="/showroom" className="btn-primary mt-8">
        Browse the showroom
      </Link>
    </div>
  );
}
