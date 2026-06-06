import { Link } from "react-router-dom";
import NewHeroImage from "../assets/Images/Newheroimage.jpeg";

const defaultImage = NewHeroImage;

function Hero({
  headline = "Creating Brighter Futures for Children in Need",
  subtitle = "Amani Village of Hope provides shelter, education, and loving community support so every child can thrive with dignity and joy.",
  image = defaultImage,
}) {
  return (
    <section className="hero-haven">
      <div className="hero-haven__visual">
        <img src={image} alt="Children and caregivers at Amani Village" className="hero-haven__photo" />
        
        {/* Overlay gradient fade from right to left */}
        <div className="hero-haven__overlay" aria-hidden="true" />
        
        {/* Content overlay positioned on image */}
        <div className="hero-haven__content">
          <div className="hero-haven__intro">
            <h1 className="hero-haven__title">{headline}</h1>
            <p className="hero-haven__subtitle">{subtitle}</p>
            <div className="hero-haven__actions">
              <Link to="/about" className="btn btn--primary">
                Learn Our Mission
              </Link>
              <Link to="/gallery" className="btn btn--outline">
                Meet Our Kids
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
