// src/components/Testimonials.jsx
import React from 'react';
import './styles/testimonials.css';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    quote:
    "We needed privacy to run meetings and a dedicated room for our 15-person team. The suite gave us both without any setup pain.",
    name: "Neha Kapoor",
    title: " Director, Hekso Labs",
  },
  {
    quote:
      "We outgrew coworking but didn’t want a full lease. The suite was the perfect in-between.",
    name: "Tarun M.",
    title: "CEO, Trueform Technologies",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2>What Our Clients Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((t, index) => (
            <div className="testimonial-card" key={index}>
              <div className="testimonial-quote">
                <FaQuoteLeft className="testimonial-quote-icon" />
                {t.quote}
              </div>
              <p className="testimonial-author">
                — {t.name}, <span>{t.title}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
