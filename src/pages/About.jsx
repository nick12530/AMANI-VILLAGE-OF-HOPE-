import { useState } from "react";
import AmanikidsImage from "../assets/Images/Amanikids.jpeg";
import DonationModal from "../components/DonationModal";

const stories = [
  {
    name: "A path to the classroom",
    text: "With tutoring and school supplies, children who once struggled to attend class are now thriving—and dreaming of careers they never thought possible.",
  },
  {
    name: "A place called home",
    text: "Residential care gave one sibling group stability, daily meals, and the comfort of knowing they would not face the future alone.",
  },
  {
    name: "Community that cares",
    text: "Volunteers and local partners help us run outreach programs that strengthen families before crisis—and support them through recovery.",
  },
];

function About() {
  const [donationModalOpen, setDonationModalOpen] = useState(false);
  return (
    <div className="page-about">
      <section className="page-hero-simple">
        <div className="container">
          <h1 className="page-hero-simple__title">About Us</h1>
          <p className="page-hero-simple__text">
            <strong>Amani</strong> means peace. We exist so every child can grow up
            safe, educated, and surrounded by people who believe in their worth.
          </p>
        </div>
      </section>

      <section className="welcome-band">
        <div className="container about-split">
          <div className="about-split__media">
            <img
              src={AmanikidsImage}
              alt="Children learning together"
            />
          </div>
          <div className="about-split__copy">
            <h2>Our Mission</h2>
            <p>
              To provide shelter, education, counseling, and community support that
              empowers vulnerable children and families to build stable, hopeful lives.
            </p>
            <h2>Our Vision</h2>
            <p>
              A world where no child lacks a safe home, quality learning, or a
              community that champions their future.
            </p>
          </div>
        </div>
      </section>

      <section className="stories-band">
        <div className="container">
          <h2 className="section-head__title section-head__title--center">
            Success Stories
          </h2>
          <div className="stories-row">
            {stories.map((story) => (
              <article key={story.name} className="story-card">
                <h3>{story.name}</h3>
                <p>{story.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="donate" className="donate-band">
        <div className="container donate-band__inner">
          <h2>Partner With Us</h2>
          <p>
            Your generosity fuels meals, school fees, counseling, and the daily
            work of building hope. Choose how you'd like to support us below.
          </p>
          <button 
            className="btn btn--primary"
            onClick={() => setDonationModalOpen(true)}
          >
            Ways to Donate
          </button>
        </div>
      </section>

      <DonationModal 
        open={donationModalOpen} 
        onClose={() => setDonationModalOpen(false)} 
      />
    </div>
  );
}

export default About;
