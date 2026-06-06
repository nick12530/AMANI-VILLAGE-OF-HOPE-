import AmanigeneralImage from "../assets/Images/Amanigeneral.jpeg";
import AmanikidsImage from "../assets/Images/Amanikids.jpeg";
import KidsgenImage from "../assets/Images/kidsgen.jpeg";

const programs = [
  {
    title: "Residential Care",
    text: "Safe housing and round-the-clock support for children who need a stable place to call home.",
    image: AmanigeneralImage,
  },
  {
    title: "Educational Development",
    text: "Classroom learning, tutoring, and life skills that open doors to a brighter future.",
    image: AmanikidsImage,
  },
  {
    title: "Healthcare & Well-being",
    text: "Check-ups, counseling, and wellness programs that care for the whole child.",
    image: KidsgenImage,
  },
];

function ProgramsSection({ showHeading = true }) {
  return (
    <section className="programs-band">
      <div className="container">
        {showHeading && (
          <header className="section-head">
            <h2 className="section-head__title">Our Programs</h2>
            <p className="section-head__lead">
              Holistic care designed to meet children where they are—and help them flourish.
            </p>
          </header>
        )}

        <div className="programs-row">
          {programs.map(({ title, text, image }) => (
            <article key={title} className="program-item">
              <div className="program-item__photo-wrap">
                <img src={image} alt="" className="program-item__photo" loading="lazy" />
              </div>
              <h3 className="program-item__title">{title}</h3>
              <p className="program-item__text">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProgramsSection;
