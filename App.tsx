import React, { useState, useEffect } from 'react';
import { Section } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import Experts from './components/Experts';
import News from './components/News';
import Contact from './components/Contact';
import ChatAssistant from './components/ChatAssistant';

const App: React.FC = () => {
  // Initialize current section state
  const [currentSection, setCurrentSection] = useState<Section>(Section.HOME);

  // Simple scroll-to-top on navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSection]);

  // Render the active content based on state
  const renderContent = () => {
    switch (currentSection) {
      case Section.HOME:
        return (
            <>
                <Hero onExplore={() => setCurrentSection(Section.PRODUCTS)} />
                <About />
                <Products />
                <Experts />
                <News />
            </>
        );
      case Section.ABOUT:
        return (
            <div className="pt-20 min-h-screen flex flex-col">
                <About />
                <div className="bg-chinese-paper py-10 text-center">
                    <h3 className="text-2xl font-serif text-chinese-teal">企业愿景</h3>
                    <p className="mt-4 text-ink-gray max-w-2xl mx-auto px-6">
                        成为全球领先的中式养生品牌，让东方智慧惠及世界。
                    </p>
                </div>
            </div>
        );
      case Section.PRODUCTS:
        return (
            <div className="pt-20 min-h-screen">
                <Products />
            </div>
        );
      case Section.EXPERTS:
        return (
            <div className="pt-20 min-h-screen">
                <Experts />
            </div>
        );
      case Section.NEWS:
        return (
            <div className="pt-20 min-h-screen">
                <News />
            </div>
        );
      case Section.CONTACT:
        return (
            <div className="pt-20 min-h-screen">
                <Contact />
            </div>
        );
      default:
        return <Hero onExplore={() => setCurrentSection(Section.PRODUCTS)} />;
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Navigation */}
      <Navbar currentSection={currentSection} onNavigate={setCurrentSection} />

      {/* Main Content */}
      <main>
        {renderContent()}
      </main>

      {/* Global Footer (only show on Home or Contact for specific logic, or always at bottom) */}
      {currentSection !== Section.CONTACT && (
         <footer className="bg-chinese-teal text-white py-8 text-center text-sm">
            <div className="container mx-auto">
                 <p>&copy; 2024 元气养生 YuanQi Wellness. All rights reserved.</p>
            </div>
         </footer>
      )}

      {/* AI Chatbot */}
      <ChatAssistant />
    </div>
  );
};

export default App;