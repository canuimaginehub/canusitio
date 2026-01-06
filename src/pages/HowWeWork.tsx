import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  DollarSign, 
  FileCheck, 
  CheckCircle2,
  ArrowRight,
  Handshake,
  Clock,
  ShieldCheck
} from 'lucide-react';

const principles = [
  {
    icon: DollarSign,
    title: 'Set Pricing',
    description: 'Sabes exactamente qué estás pagando desde el día uno. Sin sorpresas, sin tarifas ocultas.',
    highlight: 'Transparencia total',
  },
  {
    icon: FileCheck,
    title: 'Deliverables',
    description: 'Términos de servicio claramente establecidos. Cada entregable está documentado y acordado.',
    highlight: 'Claridad contractual',
  },
  {
    icon: Clock,
    title: 'Tiempos Definidos',
    description: 'Cronogramas realistas con hitos claros. Te mantenemos informado en cada paso.',
    highlight: 'Cumplimiento garantizado',
  },
];

const process = [
  {
    step: '01',
    title: 'Consulta Inicial',
    description: 'Entendemos tu negocio, tus desafíos y tus objetivos. Esta consulta es gratuita y sin compromiso.',
  },
  {
    step: '02',
    title: 'Propuesta Personalizada',
    description: 'Desarrollamos una propuesta a medida con precios claros y entregables definidos.',
  },
  {
    step: '03',
    title: 'Implementación',
    description: 'Nuestro equipo ejecuta el proyecto con check-ins regulares para mantenerlo informado.',
  },
  {
    step: '04',
    title: 'Soporte Continuo',
    description: 'Una vez completado, ofrecemos planes de mantenimiento y soporte para asegurar el éxito a largo plazo.',
  },
];

const HowWeWork = () => {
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
              Transparencia
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              Cómo <span className="text-gradient">Trabajamos</span>
            </h1>
            <p className="text-primary-foreground/70 text-lg">
              Creemos en la claridad. No usamos tarifas horarias confusas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nuestra Filosofía de Precios
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Creemos en la transparencia total. Cada proyecto tiene un precio fijo acordado antes de comenzar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 group"
              >
                <span className="absolute top-4 right-4 text-xs font-medium px-3 py-1 rounded-full bg-accent/10 text-accent">
                  {principle.highlight}
                </span>
                <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center mb-6">
                  <principle.icon className="w-7 h-7 text-accent-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold text-card-foreground mb-4">
                  {principle.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Nuestro Proceso
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Un enfoque estructurado que garantiza resultados consistentes.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative flex gap-8 pb-12 last:pb-0"
              >
                {/* Timeline line */}
                {index < process.length - 1 && (
                  <div className="absolute left-[27px] top-16 w-0.5 h-full bg-border" />
                )}
                
                {/* Step number */}
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center font-display font-bold text-accent-foreground text-lg z-10">
                  {step.step}
                </div>
                
                {/* Content */}
                <div className="flex-1 pt-2">
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-16 h-16 rounded-xl bg-gradient-accent flex items-center justify-center mb-6">
                  <Handshake className="w-8 h-8 text-accent-foreground" />
                </div>
                <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                  Compromiso de Confianza
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Nos comprometemos a trabajar con integridad y transparencia. Si algo no está claro, lo explicamos. Si hay un problema, lo resolvemos juntos.
                </p>
                <ul className="space-y-3">
                  {[
                    'Sin tarifas ocultas',
                    'Comunicación constante',
                    'Garantía de satisfacción',
                    'Soporte post-proyecto',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-accent-secondary/20 p-8 flex items-center justify-center">
                  <ShieldCheck className="w-32 h-32 text-accent/50" />
                </div>
              </div>
            </div>
          </motion.div>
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
              ¿Tienes preguntas sobre nuestro proceso?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Estamos aquí para responder todas tus dudas. Agenda una consulta gratuita.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Habla con Nosotros
                <ArrowRight size={20} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default HowWeWork;
