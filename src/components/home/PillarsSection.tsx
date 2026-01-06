import { motion } from 'framer-motion';
import { Briefcase, Palette, MessageCircle } from 'lucide-react';

const pillars = [
  {
    icon: Briefcase,
    title: 'Business',
    description: 'Estrategia y roadmaps de IT que escalan con tu negocio. Transformamos tu visión en soluciones tecnológicas concretas.',
    features: ['IT Strategy', 'Digital Transformation', 'Process Optimization'],
  },
  {
    icon: Palette,
    title: 'Design',
    description: 'Branding centrado en el humano y presencia web que conecta. Diseño que habla por tu marca.',
    features: ['Brand Identity', 'Web Design', 'UI/UX'],
  },
  {
    icon: MessageCircle,
    title: 'Communication',
    description: 'Conectando idiomas y plataformas. Soporte especializado en inglés y español para las Américas.',
    features: ['Translation', 'Content Strategy', 'LATAM Support'],
  },
];

export const PillarsSection = () => {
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
            Nuestros Pilares
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-6">
            Tres Pilares, Una Visión
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Los dueños de pequeños negocios deberían enfocarse en sus productos, no en el tiempo de actividad del servidor.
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
