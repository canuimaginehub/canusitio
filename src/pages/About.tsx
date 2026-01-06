import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  ArrowRight,
  Quote,
  Target,
  Heart,
  Lightbulb,
  Users
} from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Eficiencia',
    description: 'Optimizamos procesos para maximizar resultados con recursos mínimos.',
  },
  {
    icon: Heart,
    title: 'Transparencia',
    description: 'Comunicación clara y honesta en cada interacción.',
  },
  {
    icon: Lightbulb,
    title: 'Innovación',
    description: 'Soluciones creativas que mantienen a tu negocio adelante.',
  },
  {
    icon: Users,
    title: 'Colaboración',
    description: 'Trabajamos contigo, no solo para ti.',
  },
];

const About = () => {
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
              Sobre Nosotros
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              Quiénes <span className="text-gradient">Somos</span>
            </h1>
            <p className="text-primary-foreground/70 text-lg">
              Un colectivo de servicios para llevarte donde solo puedes imaginar — en negocios, diseño y comunicación.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-8">
              Nuestra Misión
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Cerrar la brecha entre los objetivos de negocio y la tecnología necesaria para alcanzarlos. 
              Simplificamos la complejidad tecnológica para que los dueños de pequeños negocios 
              puedan enfocarse en lo que realmente aman hacer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-muted">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image placeholder */}
              <div className="relative">
                <div className="w-full aspect-square max-w-md mx-auto rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center overflow-hidden">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 rounded-full bg-accent/20 mx-auto mb-4 flex items-center justify-center">
                      <span className="font-display text-4xl font-bold text-accent">NDM</span>
                    </div>
                    <p className="text-primary-foreground font-display text-xl font-semibold">
                      Norberto Di Marco
                    </p>
                    <p className="text-primary-foreground/70 text-sm">
                      Founder & CEO
                    </p>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-xl bg-accent/10 blur-xl" />
              </div>

              {/* Content */}
              <div>
                <span className="text-accent font-medium text-sm uppercase tracking-wider">
                  Nuestro Fundador
                </span>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
                  Norberto Di Marco
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Con más de 25 años de experiencia en liderazgo de IT, Norberto tiene un historial 
                  comprobado de llevar negocios "brick and mortar" a la era digital.
                </p>

                {/* Quote */}
                <div className="relative p-6 rounded-xl bg-card border border-border">
                  <Quote className="absolute -top-3 -left-3 w-8 h-8 text-accent" />
                  <p className="text-foreground italic leading-relaxed">
                    "Fundé Can U Imagine para cerrar la brecha. Los dueños de pequeños negocios 
                    tienen tiempo limitado; estoy aquí para resolver el problema del desorden 
                    tecnológico para que puedan enfocarse en lo que aman."
                  </p>
                  <p className="text-accent font-medium mt-4">— Norberto Di Marco</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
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
              Nuestros Valores
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Los principios que guían cada decisión y cada interacción.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="p-6 rounded-xl bg-card border border-border text-center hover:border-accent/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold text-card-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {value.description}
                </p>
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
              ¿Listo para conocernos?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Agenda una consulta y descubre cómo podemos ayudarte a alcanzar tus objetivos.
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

export default About;
