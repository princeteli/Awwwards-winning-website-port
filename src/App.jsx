import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import gsap from "gsap";
import { ScrollTrigger, ScrollSmoother } from "gsap/all";
import MessagePage from "./pages/MessagePage";
import FlavorPage from "./pages/FlavorPage";
import { useGSAP } from "@gsap/react";
import NutritionPage from "./pages/NutritionPage";
import BenefitPage from "./pages/BenefitPage";
import ReviewPage from "./pages/ReviewPage";
import FooterSection from "./section/FooterSection";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const App = () => {
  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    });
  });
  return (
    <main>
      <Navbar />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <HomePage />
          <MessagePage />
          <FlavorPage />
          <NutritionPage />
          <div>
            <BenefitPage />
            <ReviewPage />
          </div>
          <FooterSection/>
        </div>
      </div>
    </main>
  );
};

export default App;
