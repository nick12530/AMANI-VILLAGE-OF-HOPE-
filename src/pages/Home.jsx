import Hero from "../components/Hero";
import WhatWeDo from "../components/WhatWeDo";
import ProgramsSection from "../components/ProgramsSection";

function Home() {
  return (
    <div className="page-home">
      <Hero />

      <section className="welcome-band">
        <div className="container">
          <h2 className="welcome-band__title">Welcome to Amani Village of Hope</h2>
          <p className="welcome-band__text">
            We are a community-driven children&apos;s home dedicated to restoring
            dignity, hope, and opportunity. Through shelter, education, and outreach,
            we walk alongside children and families on the path to brighter tomorrows.
          </p>
        </div>
      </section>

      <section className="what-band">
        <div className="container">
          <h2 className="what-band__heading">What We Do</h2>
          <WhatWeDo />
        </div>
      </section>

      <ProgramsSection />
    </div>
  );
}

export default Home;
