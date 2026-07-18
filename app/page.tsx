import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { LogoCloud } from '@/components/landing/LogoCloud';
import { Statistics } from '@/components/landing/Statistics';
import { Problem } from '@/components/landing/Problem';
import { Features } from '@/components/landing/Features';
import { StudyPlatform } from '@/components/landing/StudyPlatform';
import { EssayAI } from '@/components/landing/EssayAI';
import { Timeline } from '@/components/landing/Timeline';
import { Testimonials } from '@/components/landing/Testimonials';
import { FAQSection } from '@/components/landing/FAQSection';
import { PricingSection } from '@/components/landing/PricingSection';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top" className="relative">
        <Hero />
        <LogoCloud />
        <Statistics />
        <Problem />
        <Features />
        <StudyPlatform />
        <EssayAI />
        <Timeline />
        <Testimonials />
        <FAQSection />
        <PricingSection />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
