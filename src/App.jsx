import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import gsap from "gsap";
import { ScrollTrigger, ScrollSmoother } from "gsap/all";
import MessagePage from "./pages/MessagePage";
import FlavorPage from "./pages/FlavorPage";
import { useGSAP } from "@gsap/react";
import NutritionPage from "./pages/NutritionPage";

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
          <NutritionPage/>
        </div>
      </div>
    </main>
  );
};

export default App;
