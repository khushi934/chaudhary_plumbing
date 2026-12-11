import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Wrench, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { updateSEO } from '../utils/seo';

export default function NotFound() {
  useEffect(() => {
    return updateSEO({
      title: `Page Not Found | ${BUSINESS.name}`,
      description: `The page you are looking for could not be found. Explore plumbing services in Basti, Uttar Pradesh from ${BUSINESS.name}.`,
      path: '/404',
      robots: 'noindex, nofollow',
    });
  }, []);

  return (
    <main className="bg-gray-50 min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <p className="text-sm font-bold tracking-widest uppercase text-brand-navy/70">404 Error</p>
        <h1 className="text-3xl md:text-5xl font-extrabold text-brand-navy">
          Page Not Found
        </h1>
        <p className="text-gray-600 text-lg leading-relaxed">
          Sorry, the page you requested does not exist or has moved. You can return to our homepage or browse our plumbing services in Basti, Uttar Pradesh.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-navy text-white font-semibold rounded-lg hover:bg-opacity-90 transition-all"
          >
            <Home className="w-5 h-5" /> Go to Homepage
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-brand-navy text-brand-navy font-semibold rounded-lg hover:bg-brand-navy hover:text-white transition-all"
          >
            <Wrench className="w-5 h-5" /> View Services
          </Link>
          <a
            href={`tel:${BUSINESS.phone}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white font-semibold rounded-lg hover:bg-[#1ebe57] transition-all"
          >
            <Phone className="w-5 h-5" /> Call Us
          </a>
        </div>
      </div>
    </main>
  );
}
