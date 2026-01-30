import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, MapPin, Globe, Clock, Send, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

const WHATSAPP_NUMBER = '+5491132994717';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, '')}`;

const Contact = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });

  const contactInfo = [
    { icon: MapPin, title: t.contactPage.info.location, value: t.contactPage.info.locationValue },
    { icon: Globe, title: t.contactPage.info.specialty, value: t.contactPage.info.specialtyValue },
    { icon: Mail, title: t.contactPage.info.email, value: 'admin@canuimagine.co' },
    { icon: MessageSquare, title: t.contactPage.info.whatsapp, value: WHATSAPP_NUMBER, isLink: true, href: WHATSAPP_URL },
    { icon: Clock, title: t.contactPage.info.availability, value: t.contactPage.info.availabilityValue },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/send-email.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        toast({
          title: t.contactPage.form.success,
          description: t.contactPage.form.successDescription
        });
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        toast({
          title: 'Error',
          description: result.error || 'Failed to send message. Please try again.',
          variant: 'destructive'
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: 'Error',
        description: 'Network error. Please check your connection and try again.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">{t.contactPage.label}</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mt-4 mb-6">
              {t.contactPage.title} <span className="text-gradient">{t.contactPage.titleHighlight}</span>
            </h1>
            <p className="text-primary-foreground/70 text-lg">{t.contactPage.subtitle}</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">{t.contactPage.form.title}</h2>
              <p className="text-muted-foreground mb-8">{t.contactPage.form.subtitle}</p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">{t.contactPage.form.name} *</label>
                    <Input id="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder={t.contactPage.form.namePlaceholder} className="bg-card" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">{t.contactPage.form.email} *</label>
                    <Input id="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder={t.contactPage.form.emailPlaceholder} className="bg-card" />
                  </div>
                </div>
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">{t.contactPage.form.company}</label>
                  <Input id="company" value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder={t.contactPage.form.companyPlaceholder} className="bg-card" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">{t.contactPage.form.message} *</label>
                  <Textarea id="message" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={t.contactPage.form.messagePlaceholder} rows={5} className="bg-card resize-none" />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? t.contactPage.form.submitting : <>{t.contactPage.form.submit}<Send size={18} /></>}
                </Button>
              </form>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:pl-8">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">{t.contactPage.info.title}</h2>
              <p className="text-muted-foreground mb-8">{t.contactPage.info.subtitle}</p>
              <div className="space-y-6 mb-12">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{info.title}</h3>
                      {'isLink' in info && info.isLink ? (
                        <a href={info.href} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-6 rounded-xl bg-green-600 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <MessageSquare className="w-6 h-6" />
                  <h3 className="font-display text-lg font-semibold">{t.contactPage.whatsapp.title}</h3>
                </div>
                <p className="text-white/80 text-sm mb-4">{t.contactPage.whatsapp.description}</p>
                <Button
                  variant="secondary"
                  size="default"
                  className="w-full bg-white text-green-600 hover:bg-white/90"
                  onClick={() => window.open(WHATSAPP_URL, '_blank')}
                >
                  {t.contactPage.whatsapp.button}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
