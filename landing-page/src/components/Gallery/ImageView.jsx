import { Link, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import "./ImageView.css";

function ImageView() {
  const { id } = useParams();

  return (
    <main className="image-page">
      <Link to="/#gallery" className="back-gallery-btn">
        <FaArrowLeft />
        Back to Gallery
      </Link>

      <img
        src={`/images/portfolio/${id}-large.jpg`}
        alt={`Project ${id}`}
        className="large-gallery-image"
      />
    </main>
  );
}

export default ImageView;
