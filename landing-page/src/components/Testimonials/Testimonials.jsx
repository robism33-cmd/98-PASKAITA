import "./Testimonials.css";

function Testimonials({ testimonials }) {
  return (
    <section id="testimonials" className="testimonials">
      <h2 className="section-title">WHAT OUR CLIENTS SAY</h2>

      <div className="title-line"></div>

      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <img src={item.image} alt={item.name} />

            <p>"{item.text}"</p>

            <h4>{item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
