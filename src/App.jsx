import React from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import MessagePage from "./pages/MessagePage";
import FlavorPage from "./pages/FlavorPage";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <main>
      <Navbar />
      <HomePage />
      <MessagePage />
      <FlavorPage />

    </main>
  );
};

export default App;
