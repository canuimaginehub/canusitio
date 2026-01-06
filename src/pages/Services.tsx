import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Cloud, Server, Shield, ShieldCheck, FileSearch, Palette, Globe, Video, CalendarCheck, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      category: t.servicesPage.categories.it.title,
      icon: Server,
      description: t.servicesPage.categories.it.description,
      items: [
        { icon: Cloud, title: t.servicesPage.categories.it.cloud.title, description: t.servicesPage.categories.it.cloud.description },
        { icon: Server, title: t.servicesPage.categories.it.hosting.title, description: t.servicesPage.categories.it.hosting.description },
        { icon: Shield, title: t.servicesPage.categories.it.continuity.title, description: t.servicesPage.categories.it.continuity.description },
      ],
    },
    {
      category: t.servicesPage.categories.cyber.title,
      icon: ShieldCheck,
      description: t.servicesPage.categories.cyber.description,
      items: [
        { icon: FileSearch, title: t.servicesPage.categories.cyber.audits.title, description: t.servicesPage.categories.cyber.audits.description },
        { icon: ShieldCheck, title: t.servicesPage.categories.cyber.compliance.title, description: t.servicesPage.categories.cyber.compliance.description },
        { icon: Shield, title: t.servicesPage.categories.cyber.defense.title, description: t.servicesPage.categories.cyber.defense.description },
      ],
    },
    {
      category: t.servicesPage.categories.creative.title,
      icon: Palette,
      description: t.servicesPage.categories.creative.description,
      items: [
        { icon: Palette, title: t.servicesPage.categories.creative.branding.title, description: t.servicesPage.categories.creative.branding.description },
        { icon: Globe, title: t.servicesPage.categories.creative.web.title, description: t.servicesPage.categories.creative.web.description },
        { icon: Video, title: t.servicesPage.categories.creative.content.title, description: t.servicesPage.categories.creative.content.description },
      ],
    },
    {
      category: t.servicesPage.categories.growth.title,
      icon: Sparkles,
      description: t.servicesPage.categories.growth.description,
      items: [
        { icon: CalendarCheck, title: t.servicesPage.categories.growth.checkins.title, description: t.servicesPage.categories.growth.checkins.description },
        { icon: Sparkles, title: t.servicesPage.categories.growth.automation.title, description: t.servicesPage.categories.growth.automation.description },
      ],
    },
  ];

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">{t.servicesPage.label}</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              {t.servicesPage.title} <span className="text-gradient">{t.servicesPage.titleHighlight}</span>
            </h1>
            <p className="text-primary-foreground/70 text-lg">{t.servicesPage.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((category) => (
              <motion.div key={category.category} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center">
                    <category.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">{category.category}</h2>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: itemIndex * 0.1 }} className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300 group">
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                        <item.icon className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">{t.servicesPage.ctaTitle}</h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">{t.servicesPage.ctaDescription}</p>
            <Button variant="hero" size="xl" asChild><Link to="/contact">{t.servicesPage.ctaButton}<ArrowRight size={20} /></Link></Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
