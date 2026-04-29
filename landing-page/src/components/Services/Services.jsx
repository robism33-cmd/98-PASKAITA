import {
  FaWordpress,
  FaShoppingCart,
  FaCloud,
  FaLanguage,
  FaPlane,
  FaChartLine,
} from "react-icons/fa";
import "./Services.css";

const services = [
  {
    icon: <FaWordpress />,
    title: "LOREM IPSUM",
    text: "Lorem ipsum dolor sit amet placerat facilisis felis mi in tempus eleifend.",
  },
  {
    icon: <FaShoppingCart />,
    title: "DOLOR SIT AMET",
    text: "Praesent scelerisque scelerisque erat eu hendrerit phasellus.",
  },
  {
    icon: <FaCloud />,
    title: "TEMPOR INCIDIDUNT",
    text: "Donec vel sapien augue integer urna vel turpis cursus porta.",
  },
  {
    icon: <FaLanguage />,
    title: "CONSECTETUR ELIT",
    text: "Aliquam erat volutpat praesent commodo cursus magna vel.",
  },
  {
    icon: <FaPlane />,
    title: "MAGNA ALIQUA",
    text: "Fusce dapibus tellus ac cursus commodo tortor mauris condimentum.",
  },
  {
    icon: <FaChartLine />,
    title: "SED DO EIUSMOD",
    text: "Aenean lacinia bibendum nulla sed consectetur vivamus sagittis.",
  },
];

function Services() {
  return (
    <section id="services" className="services">
      <h2 className="section-title services-title">OUR SERVICES</h2>
      <div className="title-line services-line"></div>

      <div className="services-grid">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
