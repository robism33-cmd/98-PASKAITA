import { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

import "./Contact.css";

function Contact({ addTestimonial }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    avatar: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "avatar") {
      const imageUrl = URL.createObjectURL(files[0]);

      setFormData({
        ...formData,
        avatar: imageUrl,
      });

      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.message) return;

    addTestimonial({
      name: formData.name,
      message: formData.message,
      image: formData.avatar || "/images/testimonials/01.jpg",
    });

    setFormData({
      name: "",
      email: "",
      message: "",
      avatar: "",
    });

    e.target.reset();
  };

  return (
    <section id="contact" className="contact">
      <h2 className="section-title contact-title">GET IN TOUCH</h2>
      <div className="title-line contact-line"></div>

      <div className="contact-wrapper">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="file"
            name="avatar"
            accept="image/*"
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Message"
            onChange={handleChange}
          ></textarea>

          <button type="submit">SEND MESSAGE</button>
        </form>

        <div className="contact-info">
          <h3>Contact Info</h3>

          <div className="info-item">
            <FaMapMarkerAlt />
            <span>Vilnius, Lietuva</span>
          </div>

          <div className="info-item">
            <FaPhoneAlt />
            <span>+370 600 00000</span>
          </div>

          <div className="info-item">
            <FaEnvelope />
            <span>info@reactlanding.lt</span>
          </div>
        </div>
      </div>

      <div className="socials">
        <a href="#">
          <FaFacebookF />
        </a>
        <a href="#">
          <FaTwitter />
        </a>
        <a href="#">
          <FaInstagram />
        </a>
        <a href="#">
          <FaLinkedinIn />
        </a>
      </div>
    </section>
  );
}

export default Contact;
