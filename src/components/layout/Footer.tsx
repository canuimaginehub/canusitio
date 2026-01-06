import { Link } from 'react-router-dom';
import { Mail, MapPin, Globe } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="font-display text-2xl font-bold">
              Can U <span className="text-gradient">Imagine</span>
            </h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-lg">{t.footer.links}</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">{t.nav.home}</Link>
              <Link to="/services" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">{t.nav.services}</Link>
              <Link to="/why-choose-us" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">{t.nav.whyChooseUs}</Link>
              <Link to="/about" className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">{t.nav.about}</Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-lg">{t.footer.servicesTitle}</h4>
            <nav className="flex flex-col gap-2">
              <span className="text-primary-foreground/70 text-sm">{t.footer.services.managed}</span>
              <span className="text-primary-foreground/70 text-sm">{t.footer.services.cyber}</span>
              <span className="text-primary-foreground/70 text-sm">{t.footer.services.design}</span>
              <span className="text-primary-foreground/70 text-sm">{t.footer.services.web}</span>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-lg">{t.footer.contactTitle}</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <MapPin size={16} className="text-accent" />
                <span>{t.footer.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Globe size={16} className="text-accent" />
                <span>{t.footer.support}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
                <Mail size={16} className="text-accent" />
                <span>info@canuimagine.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} Can U Imagine. {t.footer.copyright}
          </p>
          <p className="text-primary-foreground/50 text-sm">
            {t.footer.builtWith}
          </p>
        </div>
      </div>
    </footer>
  );
};
