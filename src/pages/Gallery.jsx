import AmanigeneralImage from "../assets/Images/Amanigeneral.jpeg";
import AmanikidsImage from "../assets/Images/Amanikids.jpeg";
import CommunityImage from "../assets/Images/Community.jpeg";
import DayoutImage from "../assets/Images/dayout.jpeg";
import FooteramanImage from "../assets/Images/Footeramani.jpeg";
import KidsgenImage from "../assets/Images/kidsgen.jpeg";
import RevsponsorsImage from "../assets/Images/Revsponsors.jpeg";

const images = [
  {
    src: AmanigeneralImage,
    caption: "Safe Haven",
    description: "Our children in a nurturing environment",
    tall: true,
  },
  {
    src: AmanikidsImage,
    caption: "Learning & Growth",
    description: "Educational programs for bright futures",
    tall: false,
  },
  {
    src: CommunityImage,
    caption: "Community Care",
    description: "Together building stronger families",
    tall: false,
  },
  {
    src: DayoutImage,
    caption: "Joy & Moments",
    description: "Creating lasting memories",
    tall: true,
  },
  {
    src: KidsgenImage,
    caption: "Health & Wellness",
    description: "Caring for whole child development",
    tall: false,
  },
  {
    src: FooteramanImage,
    caption: "Family Bonds",
    description: "Strengthening relationships",
    tall: true,
  },
  {
    src: RevsponsorsImage,
    caption: "Partnership",
    description: "Community support & advocacy",
    tall: false,
  },
  {
    src: AmanikidsImage,
    caption: "Future Leaders",
    description: "Empowering tomorrow's changemakers",
    tall: false,
  },
];

function Gallery() {
  return (
    <div className="page-gallery">
      <section className="page-hero-simple page-hero-simple--compact">
        <div className="container page-hero-simple__row">
          <h1 className="page-hero-simple__title">Amani Village Pictorial</h1>
          <p className="page-hero-simple__text">Moments of hope, healing, and transformation</p>
        </div>
      </section>

      <div className="container">
        <div className="masonry-gallery">
          {images.map(({ src, caption, description, tall }, i) => (
            <figure
              key={i}
              className={`masonry-gallery__item ${tall ? "masonry-gallery__item--tall" : ""}`}
            >
              <img src={src} alt={caption} loading="lazy" />
              <div className="masonry-gallery__overlay">
                <div className="masonry-gallery__content">
                  <h3 className="masonry-gallery__caption">{caption}</h3>
                  <p className="masonry-gallery__description">{description}</p>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Gallery;
