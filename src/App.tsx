import React from 'react';
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LeadGeneration from './components/LeadGeneration';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import Financing from './components/Financing';
import Gallery from './components/Gallery';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import Chatbox from './components/Chatbox';
import ContactForm from './components/ContactForm';
import CustomPoolDesign from './components/services/CustomPoolDesign';
import PoolConstruction from './components/services/PoolConstruction';
import PoolRenovation from './components/services/PoolRenovation';
import HardscapeLandscaping from './components/services/HardscapeLandscaping';
import MasonryOutdoorFeatures from './components/services/MasonryOutdoorFeatures';

function App() {
  const [showContactForm, setShowContactForm] = useState(false);
  const [currentServicePage, setCurrentServicePage] = useState<string | null>(null);

  const handleShowContactForm = () => {
    setShowContactForm(true);
    setCurrentServicePage(null);
  };

  const handleBackToHome = () => {
    setShowContactForm(false);
    setCurrentServicePage(null);
  };

  const handleShowServicePage = (servicePage: string) => {
    setCurrentServicePage(servicePage);
    setShowContactForm(false);
    window.scrollTo(0, 0);
  };

  if (showContactForm) {
    return <ContactForm onBack={handleBackToHome} />;
  }

  if (currentServicePage === 'custom-pool-design') {
    return <CustomPoolDesign onBack={handleBackToHome} onGetEstimate={handleShowContactForm} onServiceSelect={handleShowServicePage} />;
  }

  if (currentServicePage === 'pool-construction') {
    return <PoolConstruction onBack={handleBackToHome} onGetEstimate={handleShowContactForm} onServiceSelect={handleShowServicePage} />;
  }

  if (currentServicePage === 'pool-renovation') {
    return <PoolRenovation onBack={handleBackToHome} onGetEstimate={handleShowContactForm} onServiceSelect={handleShowServicePage} />;
  }

  if (currentServicePage === 'hardscape-landscaping') {
    return <HardscapeLandscaping onBack={handleBackToHome} onGetEstimate={handleShowContactForm} onServiceSelect={handleShowServicePage} />;
  }

  if (currentServicePage === 'masonry-outdoor-features') {
    return <MasonryOutdoorFeatures onBack={handleBackToHome} onGetEstimate={handleShowContactForm} onServiceSelect={handleShowServicePage} />;
  }

  return (
    <div className="min-h-screen">
      <Header onGetEstimate={handleShowContactForm} />
      <Hero onStartDesign={handleShowContactForm} />
      <LeadGeneration onRequestConsultation={handleShowContactForm} />
      <About />
      <Services onServiceSelect={handleShowServicePage} />
      <Testimonials />
      <Process />
      <Financing />
      <Gallery />
      <FinalCTA onRequestConsultation={handleShowContactForm} />
      <Footer />
      <Chatbox />
    </div>
  );
}

export default App;