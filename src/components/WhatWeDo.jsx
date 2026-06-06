import { useState } from "react";
import DetailModal from "./DetailModal";

const items = [
  {
    id: "haven",
    title: "Our Safe Haven",
    summary: "Shelter, meals, and a nurturing home for vulnerable children.",
    tone: "tone-blue",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M8 22L24 8l16 14v16a2 2 0 01-2 2H10a2 2 0 01-2-2V22z" strokeLinejoin="round" />
        <path d="M18 38V26h12v12" strokeLinejoin="round" />
      </svg>
    ),
    details: (
      <p>
        We offer safe residential care, nutritious meals, and counseling in a
        family-style environment where children find stability, healing, and
        belonging.
      </p>
    ),
  },
  {
    id: "nutrition",
    title: "Nutritional Care",
    summary: "Healthy meals and wellness support for growing bodies.",
    tone: "tone-green",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="24" cy="26" r="10" />
        <path d="M18 14h12M24 8v6" strokeLinecap="round" />
      </svg>
    ),
    details: (
      <p>
        Daily balanced meals, hygiene education, and health monitoring ensure
        children have the energy to learn, play, and grow strong.
      </p>
    ),
  },
  {
    id: "education",
    title: "Educational Growth",
    summary: "Schooling, tutoring, and mentorship for every child.",
    tone: "tone-orange",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M10 14l14-8 14 8-14 8-14-8z" strokeLinejoin="round" />
        <path d="M24 22v14M14 26v10M34 26v10" strokeLinecap="round" />
      </svg>
    ),
    details: (
      <p>
        From school supplies to tutoring and mentorship, we help children stay
        in school, build skills, and dream bigger for their futures.
      </p>
    ),
  },
];

function WhatWeDo() {
  const [active, setActive] = useState(null);
  const selected = items.find((i) => i.id === active);

  return (
    <>
      <div className="what-we-do">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`what-card ${item.tone}`}
            onClick={() => setActive(item.id)}
          >
            <span className="what-card__icon">{item.icon}</span>
            <h3 className="what-card__title">{item.title}</h3>
            <p className="what-card__text">{item.summary}</p>
          </button>
        ))}
      </div>

      <DetailModal
        open={Boolean(selected)}
        onClose={() => setActive(null)}
        title={selected?.title}
      >
        {selected?.details}
      </DetailModal>
    </>
  );
}

export default WhatWeDo;
