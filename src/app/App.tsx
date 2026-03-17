import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProductSection } from './components/ProductSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TargetUsersSection } from './components/TargetUsersSection';
import { MarketImpactSection } from './components/MarketImpactSection';
import { PartnersSection } from './components/PartnersSection';
import { ProductionProcessSection } from './components/ProductionProcessSection';
import { TeamSection } from './components/TeamSection';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        <HeroSection />
        <AboutSection />
        <ProductSection />
        <WhyChooseSection />
        <TargetUsersSection />
        <MarketImpactSection />
        <ProductionProcessSection />
        <PartnersSection />
        <TeamSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  );
}
