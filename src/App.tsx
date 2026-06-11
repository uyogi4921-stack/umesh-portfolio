import { Navbar } from './components/navbar/Navbar';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { Experience } from './components/experience/Experience';
import { Services } from './components/services/Services';
import { Projects } from './components/projects/Projects';
import { Testimonials } from './components/testimonials/Testimonials';
import { Footer } from './components/footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Services />
        <Projects />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

export default App;
