import { Link } from "react-router-dom";
import "./Gallery.css";

const galleryItems = Array.from({ length: 9 }, (_, index) => {
  const id = String(index + 1).padStart(2, "0");

  return {
    id,
    small: `/images/portfolio/${id}-small.jpg`,
    title: `Project ${index + 1}`,
  };
});

function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <h2 className="section-title">Gallery</h2>
      <div className="title-line"></div>

      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <Link
            to={`/gallery/${item.id}`}
            className="gallery-card"
            key={item.id}
          >
            <img src={item.small} alt={item.title} />

            <div className="gallery-overlay">
              <h3>{item.title}</h3>
              <p>View Project</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
