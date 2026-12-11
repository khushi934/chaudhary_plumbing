import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle2, ShowerHead, Wrench, Droplets } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { updateSEO, buildServiceSchema } from '../utils/seo';
import RelatedServices from '../components/RelatedServices';

const PAGE_PATH = '/bathroom-plumbing-basti';

export default function BathroomPlumbing() {
  useEffect(() => {
    const title = `Bathroom Fitting & Plumbing in Basti, Uttar Pradesh | ${BUSINESS.name}`;
    const description = `Expert bathroom fitting and plumbing repair in Basti, Uttar Pradesh by ${BUSINESS.name}. Showers, washbasins, geysers, flush tanks & complete bathroom fixtures. Call ${BUSINESS.phone}.`;
    return updateSEO({
      title,
      description,
      path: PAGE_PATH,
      keywords: 'bathroom fitting in basti, bathroom plumbing basti uttar pradesh, shower fitting basti, geyser installation basti',
      schema: buildServiceSchema({
        name: 'Bathroom Fitting and Plumbing in Basti, Uttar Pradesh',
        description,
        path: PAGE_PATH,
      }),
    });
  }, []);

  const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hello, I need help with bathroom plumbing in Basti, Uttar Pradesh.')}`;

  const services = [
    { icon: <ShowerHead className="w-6 h-6 text-blue-500" />, title: 'Shower & Mixer Fitting', desc: 'Installation and repair of shower systems, mixer taps, and overhead showers.' },
    { icon: <Wrench className="w-6 h-6 text-brand-navy" />, title: 'Washbasin Installation', desc: 'Wall-mounted and pedestal washbasin fitting with proper plumbing connections.' },
    { icon: <Droplets className="w-6 h-6 text-blue-400" />, title: 'Geyser & Water Heater', desc: 'Installation and repair of geysers and water heaters with safe plumbing connections.' },
    { icon: <Wrench className="w-6 h-6 text-green-600" />, title: 'Flush Tank Repair', desc: 'Fixing running toilets, leaking flush tanks, and complete flush mechanism replacement.' },
    { icon: <ShowerHead className="w-6 h-6 text-purple-500" />, title: 'Bathroom Tile Waterproofing', desc: 'Sealing and waterproofing around bathroom fixtures to prevent seepage.' },
    { icon: <Droplets className="w-6 h-6 text-cyan-500" />, title: 'Complete Bathroom Plumbing', desc: 'End-to-end new bathroom plumbing setup for new constructions and renovations in Basti.' },
  ];

  return (
    <main className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-brand-navy pt-20 pb-16 text-center text-white">
        <div className="max-w-4xl mx-auto px-4">
          <nav className="text-sm text-gray-400 mb-6 flex justify-center gap-2" aria-label="breadcrumb">
            <Link to="/" className="hover:text-white underline">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white underline">Services</Link>
            <span>/</span>
            <span className="text-gray-300">Bathroom Plumbing</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Bathroom Fitting &amp; Plumbing in Basti, Uttar Pradesh
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Complete bathroom plumbing installation and repair services in Basti.
            From shower fitting to geyser installation — we handle every fixture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <a href={`tel:${BUSINESS.phone}`} className="inline-flex justify-center items-center gap-2 rounded-lg bg-white text-brand-navy font-bold px-8 py-3 text-lg hover:bg-gray-100 transition-all">
              <Phone className="w-5 h-5" /> Call Now
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 rounded-lg bg-[#25D366] text-white font-bold px-8 py-3 text-lg hover:bg-[#1ebe57] transition-all">
              <MessageCircle className="w-5 h-5" /> WhatsApp Enquiry
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12 md:py-20">
        {/* Intro */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-4">
            Expert Bathroom Plumbing Services in Basti
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Chaudhary Plumbing Works provides professional bathroom fitting and plumbing repair services across Basti, Uttar Pradesh.
            Whether you are setting up a new bathroom or need repairs to existing fittings, our experienced team ensures quality workmanship.
            From {BUSINESS.streetAddress}, we serve customers across Basti and surrounding areas.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            From simple tap replacement to full bathroom plumbing for new homes, we handle every job with care and clear communication.
            No hidden charges and prompt local support across Basti.
          </p>
        </section>

        {/* Services Grid */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-8">
            Bathroom Plumbing Services We Offer
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  {s.icon}
                  <h3 className="font-bold text-gray-900 text-lg">{s.title}</h3>
                </div>
                <p className="text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-12 bg-brand-navy text-white rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Choose Chaudhary Plumbing Works?</h2>
          <ul className="space-y-4">
            {[
              'Experienced bathroom plumber based in Basti, Uttar Pradesh',
              'Fast response — available 6 days a week',
              'Transparent pricing — no hidden charges',
              'Quality fittings and durable installation',
              'Both new installation and repair work',
              'Serving homeowners and properties across Basti',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <span className="text-gray-200">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="text-center mb-12">
          <h2 className="text-2xl font-bold text-brand-navy mb-3">Need Bathroom Plumbing in Basti?</h2>
          <p className="text-gray-600 mb-6 text-lg">Contact us now for reliable bathroom fitting and plumbing services across Basti, Uttar Pradesh.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="inline-flex justify-center items-center gap-2 rounded-lg bg-brand-navy text-white font-bold px-8 py-4 text-lg hover:bg-opacity-90 transition-all">
              <Phone className="w-5 h-5" /> Call {BUSINESS.phone}
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 rounded-lg bg-green-600 text-white font-bold px-8 py-4 text-lg hover:bg-green-700 transition-all">
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </section>

        <RelatedServices currentPath={PAGE_PATH} />
      </div>
    </main>
  );
}
