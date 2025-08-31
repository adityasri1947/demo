import { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Solutions from "./components/Solutions";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import whatsappIcon from "/whatsapp-icon.png"; 

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Hero />;
      case "about":
        return <About />;
      case "services":
        return <Services />;
      case "projects":
        return <Projects />;
      case "solutions":
        return <Solutions />;
      case "team":
        return <Team />;
      case "testimonials":
        return <Testimonials />;
      case "contact":
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="min-h-screen">
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
        {renderPage()}
        <Footer />
        {/* WhatsApp Quick Chat Button */}
        <a
          href="https://wa.me/918xxxxxxxxx"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 left-6 z-50"
        >
          <img
            src={whatsappIcon}
            alt="WhatsApp Chat"
            className="w-14 h-14 rounded-full shadow-lg hover:scale-110 transition-transform"
          />
        </a>
      </div>
    </main>
  );
}