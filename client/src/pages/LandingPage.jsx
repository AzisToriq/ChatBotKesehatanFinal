import Navbar   from '../components/layout/Navbar.jsx';
import Footer   from '../components/layout/Footer.jsx';
import Hero     from '../components/landing/Hero.jsx';
import Features from '../components/landing/Features.jsx';
import {
  HowItWorks,
  DisclaimerSection,
  CTASection,
} from '../components/landing/LandingSections.jsx';

export default function LandingPage({ onStartChat }) {
  return (
    <>
      <Navbar onStartChat={onStartChat} />
      <main>
        <Hero onStartChat={onStartChat} />
        <Features />
        <HowItWorks />
        <DisclaimerSection />
        <CTASection onStartChat={onStartChat} />
      </main>
      <Footer />
    </>
  );
}
