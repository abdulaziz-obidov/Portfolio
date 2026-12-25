import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Process } from './components/Process';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { SpatialStage } from './components/spatial/SpatialStage';
import { TechStack } from './components/TechStack';
import { Testimonials } from './components/Testimonials';

export function App() {
  return (
    <div className="min-h-screen relative overflow-x-clip bg-transparent text-[#F8FAFC]">
      <SpatialStage />
      <Navbar />

      <main className="relative">
        <Hero />
        <Services />
        <Projects />
        <TechStack />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
