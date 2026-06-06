import ProgramsSection from "../components/ProgramsSection";
import WhatWeDo from "../components/WhatWeDo";

function Programs() {
  return (
    <div className="page-programs">
      <section className="page-hero-simple">
        <div className="container">
          <h1 className="page-hero-simple__title">Our Programs</h1>
          <p className="page-hero-simple__text">
            Every program is designed to nurture safety, learning, and lasting
            well-being for the children and families we serve.
          </p>
        </div>
      </section>

      <section className="what-band">
        <div className="container">
          <h2 className="what-band__heading">Core Services</h2>
          <WhatWeDo />
        </div>
      </section>

      <ProgramsSection showHeading={false} />
    </div>
  );
}

export default Programs;
