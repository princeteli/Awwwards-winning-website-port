import React from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import MessagePage from "./pages/MessagePage";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <main>
      <Navbar />
      <HomePage />
      <MessagePage />
      
      <div className="h-screen bg-yellow-5000"> </div>
    </main>
  );
};

export default App;
