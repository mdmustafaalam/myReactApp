import { useState } from 'react'
import './Testimonials.css'

const testimonials = [
  {
    quote: "Lumière changed the way our studio thinks about design systems. It's not a tool — it's a philosophy.",
    author: "Madeleine Voss",
    role: "Creative Director, Atelier Nord",
    initials: "MV",
  },
  {
    quote: "Finally, a platform that respects craft. Every detail feels considered, which pushes us to do the same.",
    author: "Ryo Tanaka",
    role: "Lead Designer, Studio Kinsei",
    initials: "RT",
  },
  {
    quote: "Our clients notice the difference immediately. Lumière helped us articulate what we always knew intuitively.",
    author: "Sofía Herrera",
    role: "Founder, Forma Studio",
    initials: "SH",
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__bg-stripe"></div>
      <div className="testimonials__inner">
        <div className="testimonials__header">
          <p className="section-label">What studios say</p>
          <h2 className="testimonials__title">
            Words from the<br /><em>people who know</em>
          </h2>
        </div>

        <div className="testimonials__content">
          <div className="testimonials__quote-wrap">
            <div className="testimonials__quote-mark">"</div>
            <blockquote className="testimonials__quote">
              {testimonials[active].quote}
            </blockquote>
            <div className="testimonials__author">
              <div className="testimonials__avatar">
                {testimonials[active].initials}
              </div>
              <div>
                <div className="testimonials__name">{testimonials[active].author}</div>
                <div className="testimonials__role">{testimonials[active].role}</div>
              </div>
            </div>
          </div>

          <div className="testimonials__nav">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
