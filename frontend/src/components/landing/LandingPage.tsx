import React from 'react';
import StarField from './StarField';
import Nav from './Nav';
import Hero from './Hero';
import RecapSection from './RecapSection';
import WorldsSection from './WorldsSection';
import CommunitySection from './CommunitySection';
import CastSection from './CastSection';
import ResearchSection from './ResearchSection';
import Footer from './Footer';

const LandingPage: React.FC = () => (
  <div className="ew-landing">
    <StarField />
    <div className="ew-ambient" aria-hidden="true">
      <span className="ew-blob ew-blob-a" />
      <span className="ew-blob ew-blob-b" />
      <span className="ew-blob ew-blob-c" />
    </div>

    <Nav />

    <main className="ew-main">
      <Hero />
      <RecapSection />
      <WorldsSection />
      <CommunitySection />
      <CastSection />
      <ResearchSection />
    </main>

    <Footer />
  </div>
);

export default LandingPage;
