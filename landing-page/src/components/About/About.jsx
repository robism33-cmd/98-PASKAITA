import { FaCheck } from "react-icons/fa";
import "./About.css";

const benefits = [
  "Lorem ipsum dolor sit amet",
  "Consectetur adipiscing elit",
  "Sed do eiusmod tempor",
  "Incididunt ut labore",
  "Et dolore magna aliqua",
  "Ut enim ad minim veniam",
  "Quis nostrud exercitation",
  "Ullamco laboris nisi",
  "Aliquip ex ea commodo",
];

function About() {
  return (
    <section id="about" className="about">
      <div className="about-image">
        <img src="/images/about.jpg" alt="About us" />
      </div>

      <div className="about-content">
        <h2>ABOUT US</h2>
        <div className="about-line"></div>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        <h3>Why Choose Us?</h3>

        <div className="benefits-grid">
          {benefits.map((item, index) => (
            <div className="benefit-item" key={index}>
              <FaCheck />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
