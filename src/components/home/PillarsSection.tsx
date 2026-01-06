import { motion } from 'framer-motion';
import { Briefcase, Palette, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export const PillarsSection = () => {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: Briefcase,
      title: t.pillars.business.title,
      description: t.pillars.business.description,
      features: t.pillars.business.features,
    },
    {
      icon: Palette,
      title: t.pillars.design.title,
      description: t.pillars.design.description,
      features: t.pillars.design.features,
    },
    {
      icon: MessageCircle,
      title: t.pillars.communication.title,
      description: t.pillars.communication.description,
      features: t.pillars.communication.features,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            {t.pillars.label}
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            {t.pillars.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.pillars.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <pillar.icon className="w-7 h-7 text-accent-foreground" />
              </div>

              <h3 className="font-display text-2xl font-bold text-card-foreground mb-4">
                {pillar.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {pillar.description}
              </p>

              <ul className="space-y-2">
                {pillar.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
