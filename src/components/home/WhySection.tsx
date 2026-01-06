import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Users, Award, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const reasons = [
  {
    icon: Layers,
    title: 'Ventaja "Combo"',
    description: 'Integración = Ahorro. Mientras más servicios sumas, más ahorras con nuestros descuentos por volumen.',
  },
  {
    icon: Users,
    title: 'Personalización Humana',
    description: 'Tu negocio no será desarrollado por un prompt genérico de IA. Enfatizamos la creatividad humana.',
  },
  {
    icon: Award,
    title: '25+ Años de Expertise',
    description: 'Liderado por Norberto Di Marco, con décadas de liderazgo en IT y gestión de cuentas.',
  },
  {
    icon: Globe,
    title: 'Especialidad LATAM',
    description: 'Soporte completo en español, perfecto para negocios operando a través de las Américas.',
  },
];

export const WhySection = () => {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              ¿Por qué elegirnos?
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              La Diferencia que <span className="text-gradient">Imaginamos</span>
            </h2>
            <p className="text-primary-foreground/70 text-lg mb-8 leading-relaxed">
              No solo proveemos servicios; desarrollamos productos que te ahorran tiempo. 
              Simplificamos tu modelo de negocio en una oferta integrada: Hosting, Diseño, Seguridad y Marketing.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/why-choose-us">
                Conoce más
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-xl glass hover:bg-card/20 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center mb-4">
                  <reason.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">
                  {reason.title}
                </h3>
                <p className="text-primary-foreground/60 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
