import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const CTASection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-accent" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-6">
            <Sparkles size={16} />
            <span className="text-sm font-medium">Ready to start?</span>
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            ¿Listo para construir un mundo que solo{' '}
            <span className="text-gradient">imaginabas</span>?
          </h2>

          <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
            Agenda una consulta gratuita y descubre cómo podemos transformar tu negocio 
            con soluciones tecnológicas integradas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Agenda una Consulta de Crecimiento
                <ArrowRight size={20} />
              </Link>
            </Button>
            <Button variant="outline-accent" size="xl" asChild>
              <Link to="/services">
                Explorar Servicios
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
