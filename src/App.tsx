import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustSection from "./components/TrustSection";
import Services from "./components/Services";
import UrgencySection from "./components/UrgencySection";
import Pricing from "./components/Pricing";
import Feedback from "./components/Feedback";
import SurveySection from "./components/SurveySection";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import OrbEffect from "./components/OrbEffect";

export default function App() {
  return (
    <div className="relative overflow-x-hidden">
      <OrbEffect />
      <Header />
      <main>
        <Hero />
        <TrustSection />
        <Services />
        <UrgencySection />
        <Pricing />
        <Feedback />
        <SurveySection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
