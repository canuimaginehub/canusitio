import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Layers, 
  Users, 
  Award, 
  Globe,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

const advantages = [
  {
    icon: Layers,
    title: 'La Ventaja "Combo"',
    subtitle: 'Integración = Ahorro',
    description: 'Mientras más servicios sumas, más ahorras con nuestros descuentos por volumen. Una sola factura, múltiples soluciones.',
    features: [
      'Precios integrados competitivos',
      'Un solo punto de contacto',
      'Soluciones que se complementan',
      'Descuentos por volumen'
    ],
  },
  {
    icon: Users,
    title: 'Personalización Humana',
    subtitle: 'Creatividad auténtica',
    description: 'Tu negocio no será desarrollado por un prompt genérico de IA. Ponemos énfasis en la creatividad humana para asegurar que la voz de tu negocio permanezca auténtica.',
    features: [
      'Diseño hecho por humanos',
      'Estrategia personalizada',
      'Atención al detalle',
      'Comunicación directa'
    ],
  },
  {
    icon: Award,
    title: '25+ Años de Expertise',
    subtitle: 'Experiencia comprobada',
    description: 'Liderado por Norberto Di Marco, trayendo décadas de liderazgo en IT y gestión de cuentas a tu pequeño negocio.',
    features: [
      'Track record comprobado',
      'Conocimiento profundo del sector',
      'Metodologías probadas',
      'Mejores prácticas de la industria'
    ],
  },
  {
    icon: Globe,
    title: 'Especialidad LATAM',
    subtitle: 'Soporte bilingüe',
    description: 'Soporte completo en español, perfecto para negocios operando a través de las Américas.',
    features: [
      'Inglés y Español nativo',
      'Conocimiento cultural',
      'Horarios flexibles',
      'Comunicación sin barreras'
    ],
  },
];

const WhyChooseUs = () => {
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
              Nuestra Diferencia
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              ¿Por qué <span className="text-gradient">elegirnos</span>?
            </h1>
            <p className="text-primary-foreground/70 text-lg">
              Descubre las razones por las cuales las empresas confían en Can U Imagine para sus necesidades tecnológicas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {advantages.map((advantage, index) => (
              <motion.div
                key={advantage.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-16 h-16 rounded-xl bg-gradient-accent flex items-center justify-center mb-6">
                    <advantage.icon className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <span className="text-accent font-medium text-sm uppercase tracking-wider">
                    {advantage.subtitle}
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
                    {advantage.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                    {advantage.description}
                  </p>
                  <ul className="space-y-3">
                    {advantage.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="relative">
                    <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-accent-secondary/20 p-8 flex items-center justify-center">
                      <advantage.icon className="w-32 h-32 text-accent/50" />
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-accent/10 blur-xl" />
                  </div>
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
              ¿Convencido?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Da el primer paso hacia la transformación digital de tu negocio.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Comencemos
                <ArrowRight size={20} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default WhyChooseUs;
