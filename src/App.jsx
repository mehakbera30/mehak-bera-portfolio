import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import RainyHeroBackground from './components/RainyHeroBackground.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import Skills from './pages/Skills.jsx';
import Education from './pages/Education.jsx';
import Contact from './pages/Contact.jsx';

const SCENE_MODES = ['Auto Blend', 'Study Desk', 'Candlelit Window'];

export default function App() {
  const location = useLocation();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [rainEnabled, setRainEnabled] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col bg-[#14100d] text-[#f5ead9]">
      <RainyHeroBackground
        enabled={rainEnabled}
        sceneMode={SCENE_MODES[sceneIndex]}
        dimmed={!isHome}
      />

      <Navbar
        sceneMode={SCENE_MODES[sceneIndex]}
        onCycleScene={() => setSceneIndex((i) => (i + 1) % SCENE_MODES.length)}
        rainEnabled={rainEnabled}
        onToggleRain={() => setRainEnabled((prev) => !prev)}
      />

      <main className="relative z-10 flex-1 w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 py-8 sm:py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/education" element={<Education />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}
