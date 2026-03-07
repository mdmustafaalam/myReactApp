import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    setTimeout(() => el.classList.add('hero--visible'), 100)
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero__bg-text">LUMIÈRE</div>

      <div className="hero__content">
        <p className="section-label hero__label">Redefining digital craft</p>

        <h1 className="hero__headline">
          Design that
          <br />
          <em>speaks</em> before
          <br />
          you do.
        </h1>

        <p className="hero__subtext">
          A refined creative platform for teams who believe<br />
          that aesthetics and function are inseparable.
        </p>

        <div className="hero__actions">
          <a href="#cta" className="btn-primary">Begin your journey</a>
          <a href="#features" className="btn-ghost">
            <span className="btn-ghost__arrow">→</span>
            See how it works
          </a>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__card hero__card--1">
          <div className="hero__card-tag">Brand Identity</div>
          <div className="hero__card-title">Maison Éclat</div>
          <div className="hero__card-bar" style={{ width: '80%' }}></div>
          <div className="hero__card-bar" style={{ width: '55%' }}></div>
        </div>
        <div className="hero__card hero__card--2">
          <div className="hero__card-tag">Typography</div>
          <div className="hero__card-title">Editorial</div>
          <div className="hero__card-bar" style={{ width: '90%' }}></div>
          <div className="hero__card-bar" style={{ width: '60%' }}></div>
        </div>
        <div className="hero__card hero__card--3">
          <div className="hero__card-tag">Motion</div>
          <div className="hero__card-title">Kinetics</div>
          <div className="hero__card-bar" style={{ width: '70%' }}></div>
          <div className="hero__card-bar" style={{ width: '45%' }}></div>
        </div>
        <div className="hero__stat">
          <span className="hero__stat-number">2,400+</span>
          <span className="hero__stat-label">studios worldwide</span>
        </div>
      </div>

      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line"></div>
      </div>
    </section>
  )
}
