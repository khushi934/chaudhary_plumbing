import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_ROUTES } from '../data/services';

export default function RelatedServices({ currentPath }) {
  const otherServices = SERVICE_ROUTES.filter((s) => s.path !== currentPath);

  return (
    <section className="mt-10 pt-8 border-t border-gray-200 text-center">
      <h2 className="text-xl font-bold text-brand-navy mb-4">
        Other Plumbing Services in Basti, Uttar Pradesh
      </h2>
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        {otherServices.map((s) => (
          <Link
            key={s.path}
            to={s.path}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-sm font-medium text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
          >
            {s.label} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        ))}
      </div>
      <p className="text-gray-500">
        Need another plumbing service?{' '}
        <Link to="/services" className="underline text-brand-navy font-semibold">
          View all plumbing services in Basti
        </Link>{' '}
        or{' '}
        <Link to="/contact" className="underline text-brand-navy font-semibold">
          contact us
        </Link>.
      </p>
    </section>
  );
}
