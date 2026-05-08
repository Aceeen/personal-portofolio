import { useState } from 'react';
import ParticlesBackground from './components/ParticlesBackground';
import Hero from './components/Hero';
import Vault from './components/Vault';
import Desk from './components/Desk';
import RestrictedGallery from './components/RestrictedGallery';
import ContactScroll from './components/ContactScroll';
import LanternCursor from './components/LanternCursor';
import MistDivider from './components/MistDivider';

function App() {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  return (
    <div className="relative bg-[#1E2620] min-h-screen font-sans selection:bg-[#8FA08B] selection:text-[#1E2620]">
      <LanternCursor />
      {/* Ambient background applied to normal app layout */}
      {!isGalleryOpen && <ParticlesBackground />}
      
      <main className={isGalleryOpen ? 'blur-md transition-all duration-700 pointer-events-none' : 'transition-all duration-700'}>
        <Hero />
        <Vault />
        <MistDivider />
        <Desk onUnlockGallery={() => setIsGalleryOpen(true)} />
        <MistDivider />
        <ContactScroll />
      </main>

      <RestrictedGallery 
        isOpen={isGalleryOpen} 
        onClose={() => setIsGalleryOpen(false)} 
      />
      
      <footer className="bg-[#1E2620] py-6 text-center text-[#3A4234] font-['Fira_Code'] text-sm relative z-20">
        <p>© {new Date().getFullYear()} The Archives. Hand-built with React.</p>
      </footer>
    </div>
  );
}

export default App;
