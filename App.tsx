
import React, { useRef } from 'react';
import Hero from './components/Hero';
import Arsenal from './components/Arsenal';
import Playground from './components/Playground';
import Process from './components/Process';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import BackgroundGrid from './components/BackgroundGrid';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <BackgroundGrid />
      <Navbar />
      
      <main>
        <Hero />
        <Arsenal />
        <Playground />
        <Process />
        <Footer />
      </main>

      <footer className="py-8 text-center text-slate-500 text-sm border-t border-slate-900 bg-slate-950">
        &copy; {new Date().getFullYear()} Architect's Studio. From Wireframe to Reality.
      </footer>
    </div>
  );
};

export default App;
