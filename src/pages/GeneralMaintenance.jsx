import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle2, Wrench, Settings, ShieldCheck } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { updateSEO, buildServiceSchema } from '../utils/seo';
import RelatedServices from '../components/RelatedServices';

const PAGE_PATH = '/general-plumbing-maintenance-basti';

export default function GeneralMaintenance() {
  useEffect(() => {
    const title = `General Plumbing Maintenance in Basti, Uttar Pradesh | ${BUSINESS.name}`;
    const description = `Routine residential plumbing maintenance and inspections in Basti, Uttar Pradesh by ${BUSINESS.name}. Preventive leak checks & plumbing check-ups. Call ${BUSINESS.phone}.`;
    return updateSEO({
      title,
      description,
      path: PAGE_PATH,
      keywords: 'residential plumbing services in basti, plumbing maintenance basti uttar pradesh, plumber in basti',
      schema: buildServiceSchema({
        name: 'General Plumbing Maintenance in Basti, Uttar Pradesh',
        description,
        path: PAGE_PATH,
      }),
    });
  }, []);

  const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent('Hello, I need general plumbing maintenance in Basti, Uttar Pradesh.')}`;

  const services = [
    { icon: <ShieldCheck className="w-6 h-6 text-green-600" />, title: 'Full Plumbing Inspection', desc: 'A thorough check of all water supply pipes, joints, valves, and fixtures in your home or property.' },
    { icon: <Wrench className="w-6 h-6 text-brand-navy" />, title: 'Preventive Leak Checks', desc: 'Identifying small leaks before they become big, expensive problems — saving you water and money.' },
    { icon: <Settings className="w-6 h-6 text-blue-500" />, title: 'Valve Servicing', desc: 'Checking and servicing all stop cocks, ball valves, and isolation valves to ensure they work properly.' },
    { icon: <Wrench className="w-6 h-6 text-orange-500" />, title: 'Pipe Condition Check', desc: 'Inspecting exposed pipes for corrosion, joint wear, and early signs of leakage or failure.' },
    { icon: <ShieldCheck className="w-6 h-6 text-purple-500" />, title: 'Post-Construction Checks', desc: 'Full plumbing inspection for newly constructed homes to verify all fittings are correct and watertight.' },
    { icon: <Settings className="w-6 h-6 text-cyan-500" />, title: 'Annual Maintenance Contract', desc: 'Scheduled periodic plumbing maintenance for homes and commercial properties across Basti.' },
  ];

  return (
    <main className="bg-white min-h-screen">
      <div className="bg-brand-navy pt-20 pb-16 text-center text-white">
        <div className="max-w-4xl mx-auto px-4">
          <nav className="text-sm text-gray-400 mb-6 flex justify-center gap-2" aria-label="breadcrumb">
            <Link to="/" className="hover:text-white underline">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white underline">Services</Link>
            <span>/</span>
            <span className="text-gray-300">General Maintenance</span>
          </nav>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            General Plumbing Maintenance in Basti, Uttar Pradesh
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Regular residential plumbing maintenance and inspections in Basti — prevent costly breakdowns before they happen.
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
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-4">
            Routine Plumbing Maintenance in Basti
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Preventive plumbing maintenance is the best way to avoid expensive emergency repairs.
            Chaudhary Plumbing Works provides professional plumbing inspection and maintenance services across Basti, Uttar Pradesh.
            A routine check-up can identify small leaks, worn valves, and weak pipe joints before they cause serious water damage.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            Based at {BUSINESS.streetAddress}, we serve residential homes, commercial properties, and buildings across Basti and surrounding areas.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-navy mb-8">What We Check &amp; Maintain</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-6 border border-gray-100 flex flex-col gap-3">
                <div className="flex items-center gap-3">{s.icon}<h3 className="font-bold text-gray-900 text-lg">{s.title}</h3></div>
                <p className="text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 bg-brand-navy text-white rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Choose Chaudhary Plumbing Works?</h2>
          <ul className="space-y-4">
            {[
              'Thorough inspection by experienced Basti plumber',
              'Catch problems early — save money on repairs',
              'Detailed findings and honest recommendations',
              'Available for both residential and commercial properties',
              'Flexible scheduling across Basti, Uttar Pradesh',
              'Transparent, upfront pricing',
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <span className="text-gray-200">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="text-center mb-12">
          <h2 className="text-2xl font-bold text-brand-navy mb-3">Book a Plumbing Check-Up in Basti</h2>
          <p className="text-gray-600 mb-6 text-lg">A small maintenance visit today can prevent a big, costly emergency tomorrow.</p>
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
