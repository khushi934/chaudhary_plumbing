import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Wrench, Droplets, ShowerHead, Bath, Container, Activity, Settings, ArrowRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES, SERVICE_PAGE_MAP } from '../data/services';
import { useLanguage } from '../context/LanguageContext';
import { updateSEO, buildBreadcrumbSchema } from '../utils/seo';

const Services = () => {
  const { t } = useLanguage();

  useEffect(() => {
    const title = `Plumbing Services in Basti, Uttar Pradesh | ${BUSINESS.name}`;
    const description = `Best plumbing services in Basti, Uttar Pradesh by ${BUSINESS.name}. Pipe leakage repair, bathroom fitting, tap repair, drainage repair, water pipeline & tank plumbing. Call ${BUSINESS.phone}.`;
    return updateSEO({
      title,
      description,
      path: '/services',
      keywords: 'plumbing services in basti, best plumbing services in basti, pipe leakage repair in basti, bathroom fitting in basti, tap repair in basti, drainage repair in basti, residential plumbing services in basti',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: title,
          description,
          url: `${BUSINESS.siteUrl}/services`,
        },
        buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]),
      ],
    });
  }, []);

  const getIcon = (iconName) => {
    const defaultClasses = "w-10 h-10 text-brand-navy";
    switch(iconName) {
      case 'Wrench': return <Wrench className={defaultClasses} />;
      case 'Droplets': return <Droplets className={defaultClasses} />;
      case 'ShowerHead': return <ShowerHead className={defaultClasses} />;
      case 'Bath': return <Bath className={defaultClasses} />;
      case 'Container': return <Container className={defaultClasses} />;
      case 'Activity': return <Activity className={defaultClasses} />;
      case 'Tool': return <Settings className={defaultClasses} />;
      default: return <Wrench className={defaultClasses} />;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-brand-navy pt-20 pb-16 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Plumbing Services in Basti, Uttar Pradesh
        </h1>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto px-4">
          {t('services.subtitle')}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const dynamicTitle = t(`servicesData.${service.id}.title`) || service.title;
            const whatsappMsg = `Hello, I am interested in your ${dynamicTitle} service in Basti.`;
            const whatsappUrl = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(whatsappMsg)}`;
            const servicePage = SERVICE_PAGE_MAP[service.id];
            
            return (
              <div key={service.id} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="p-8 flex-grow">
                  <div className="mb-6 bg-gray-50 w-16 h-16 rounded-xl flex items-center justify-center border border-gray-100">
                    {getIcon(service.icon)}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-3">
                    {t(`servicesData.${service.id}.title`) || service.title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {t(`servicesData.${service.id}.description`) || service.description}
                  </p>

                  {/* Link to dedicated service page */}
                  {servicePage && (
                    <Link
                      to={servicePage}
                      className="inline-flex items-center gap-1 mt-4 font-semibold text-brand-navy hover:gap-2 transition-all text-sm"
                    >
                      Learn more <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
                <div className="px-8 pb-8 mt-auto pt-4 border-t border-gray-50">
                  <a 
                    href={whatsappUrl}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-brand-green/10 text-brand-greenHover hover:bg-brand-green hover:text-white font-semibold rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t('services.contactForService')}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Services;
