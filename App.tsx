
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Benefits from './components/Benefits';
import Bonus from './components/Bonus';
import CtaSection from './components/CtaSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-[#FFF8F5] text-gray-800 antialiased">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Benefits />
        <Bonus />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
