import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import AIAssistant from './components/AIAssistant';

function App() {
  return (
    <div style={{ background: '#060F1E' }}>
      <Loader />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingButtons />
      <AIAssistant />
    </div>
  );
}

export default App;
