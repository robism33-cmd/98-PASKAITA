import { FaLayerGroup, FaMobileAlt, FaCode, FaImages } from "react-icons/fa";
import "./Features.css";

const features = [
  {
    icon: <FaLayerGroup />,
    title: "COMPONENT STRUCTURE",
    text: "Kiekviena puslapio dalis sukurta kaip atskiras React komponentas savo kataloge.",
  },
  {
    icon: <FaMobileAlt />,
    title: "RESPONSIVE DESIGN",
    text: "Puslapis prisitaiko prie telefono, planšetės ir kompiuterio ekrano dydžio.",
  },
  {
    icon: <FaCode />,
    title: "CLEAN CODE",
    text: "Aiški failų struktūra, atskiri CSS failai ir lengvai suprantamas JSX kodas.",
  },
  {
    icon: <FaImages />,
    title: "IMAGE SECTIONS",
    text: "Galerija, komanda ir atsiliepimai naudoja nuotraukas iš public/images katalogo.",
  },
];

function Features() {
  return (
    <section id="features" className="features">
      <h2 className="section-title">FEATURES</h2>
      <div className="title-line"></div>

      <div className="features-grid">
        {features.map((item, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
