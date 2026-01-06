import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Cloud, 
  Server, 
  Shield, 
  ShieldCheck, 
  FileSearch, 
  Palette, 
  Globe, 
  Video,
  CalendarCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    category: 'Managed IT & Infrastructure',
    icon: Server,
    description: 'Infraestructura tecnológica robusta y escalable para tu negocio.',
    items: [
      {
        icon: Cloud,
        title: 'Cloud Solutions',
        description: 'Migración a AWS/Azure, layouts de estructura cloud y habilitación de trabajo remoto (VPNs).',
      },
      {
        icon: Server,
        title: 'Hosting',
        description: 'Web hosting y email integrado, gestionado completamente por nosotros.',
      },
      {
        icon: Shield,
        title: 'Business Continuity',
        description: 'Backup, recuperación ante desastres y sistemas de alta disponibilidad.',
      },
    ],
  },
  {
    category: 'Cybersecurity',
    icon: ShieldCheck,
    description: 'Protección integral contra amenazas digitales.',
    items: [
      {
        icon: FileSearch,
        title: 'Risk Audits',
        description: 'Identificación de vulnerabilidades antes de que se conviertan en amenazas.',
      },
      {
        icon: ShieldCheck,
        title: 'Compliance',
        description: 'Aseguramos que cumplas con GDPR, HIPAA y estándares de la industria.',
      },
      {
        icon: Shield,
        title: 'Defense',
        description: 'Firewalls gestionados y soluciones antivirus.',
      },
    ],
  },
  {
    category: 'Creative & Digital Presence',
    icon: Palette,
    description: 'Presencia digital que conecta con tu audiencia.',
    items: [
      {
        icon: Palette,
        title: 'Branding & Design',
        description: 'Identidad visual y guías de marca que hablan tu voz.',
      },
      {
        icon: Globe,
        title: 'Web Design',
        description: 'Sitios web de alto impacto, personalizados (hechos por humanos, no IA).',
      },
      {
        icon: Video,
        title: 'Content',
        description: 'Edición de video y servicios de traducción profesional (foco US/LATAM).',
      },
    ],
  },
  {
    category: 'Growth Assistance',
    icon: Sparkles,
    description: 'Acompañamiento continuo para el crecimiento de tu negocio.',
    items: [
      {
        icon: CalendarCheck,
        title: 'Monthly Check-ins',
        description: 'Sesiones recurrentes de estrategia para ediciones web, planes de marketing y chequeos de seguridad.',
      },
      {
        icon: Sparkles,
        title: 'Automation',
        description: 'Usamos IA para automatizar lo "aburrido", dejando más espacio para la creatividad humana.',
      },
    ],
  },
];

const Services = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Nuestros Servicios
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              Soluciones <span className="text-gradient">Integradas</span>
            </h1>
            <p className="text-primary-foreground/70 text-lg">
              No solo proveemos servicios; desarrollamos productos que te ahorran tiempo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center">
                    <category.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                      {category.category}
                    </h2>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: itemIndex * 0.1 }}
                      className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                        <item.icon className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              ¿Listo para empezar?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Agenda una consulta gratuita y descubre cómo nuestras soluciones integradas pueden transformar tu negocio.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Agenda una Consulta
                <ArrowRight size={20} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
