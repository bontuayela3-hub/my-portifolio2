import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Stack from './components/Stack';
import Work from './components/Work';
import Study from './components/Study';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoBackground from './components/VideoBackground';
import { useReveal } from './hooks/useReveal';
import './App.css';

export default function App() {
  useReveal();

  return (
    <div className="app">
      <VideoBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Stack />
        <Work />
        <Study />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
