import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { PillarsSection } from '@/components/home/PillarsSection';
import { WhySection } from '@/components/home/WhySection';
import { CTASection } from '@/components/home/CTASection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <PillarsSection />
      <WhySection />
      <CTASection />
    </Layout>
  );
};

export default Index;
