import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Team from "./components/Team";
import TechStack from "./components/TechStack";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Background from "./components/Background";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext";
import { LanguageProvider } from "./context/LanguageContext";

// FontAwesome is loaded in index.html, so we don't strictly need to import it if it's external,
// but for a pure React app usually we'd install it.
// However, to keep it "same" and simple without extra npm installs if not requested,
// we rely on the CDN link we will keep in index.html (or moving to a proper React icon lib).
// The plan didn't explicitly say "install fontawesome-react", so we assume CDN or existing CSS classes map to <i> tags.
// My components use <i className="..."> which works with the CDN.

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Background />
        <Navbar />
        <div className="main-wrapper relative z-10">
          <Hero />
          <About />
          <Services />
          <Projects />
          <Team />
          <TechStack />
          <Contact />
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
