import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Features from "./components/Features/Features";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Gallery from "./components/Gallery/Gallery";
import ImageView from "./components/Gallery/ImageView";
import Testimonials from "./components/Testimonials/Testimonials";
import Team from "./components/Team/Team";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import "./App.css";

function HomePage() {
  const [testimonials, setTestimonials] = useState([
    {
      name: "Jonas",
      text: "Puikus React projektas su aiškia komponentų struktūra.",
      image: "/images/testimonials/01.jpg",
    },
    {
      name: "Arvydas",
      text: "Labai gražus dizainas ir patogiai sudėliotos sekcijos.",
      image: "/images/testimonials/02.jpg",
    },
    {
      name: "Mantas",
      text: "Geras pavyzdys mokantis React landing page kūrimo.",
      image: "/images/testimonials/03.jpg",
    },
  ]);

  const addTestimonial = (newMessage) => {
    setTestimonials((prev) => [
      ...prev,
      {
        name: newMessage.name,
        text: newMessage.message,
        image: newMessage.image || "/images/testimonials/04.jpg",
      },
    ]);
  };

  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <About />
      <Services />
      <Gallery />
      <Testimonials testimonials={testimonials} />
      <Team />
      <Contact addTestimonial={addTestimonial} />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/gallery/:id" element={<ImageView />} />
    </Routes>
  );
}

export default App;
