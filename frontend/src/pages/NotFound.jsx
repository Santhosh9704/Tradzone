import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import useSEO from '../hooks/useSEO.js';

export default function NotFound() {
  useSEO('Page Not Found', 'The page you are looking for does not exist on TradZone.');
  return (
    <section className="container-x py-24 text-center">
      <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-teal-900/5 text-teal-700">
        <Compass className="h-10 w-10" />
      </span>
      <p className="mt-6 font-display text-6xl font-bold text-teal-900">404</p>
      <h1 className="mt-3 font-display text-2xl font-bold text-teal-900">This chart doesn’t exist</h1>
      <p className="mx-auto mt-3 max-w-md text-ink-600">The page you’re looking for has moved or never existed. Head back home or explore our courses.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3.5">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/courses" className="btn-outline">Explore Courses</Link>
      </div>
    </section>
  );
}
