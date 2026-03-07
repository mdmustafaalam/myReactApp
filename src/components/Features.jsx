import './Features.css'

const features = [
  {
    number: '01',
    title: 'Precision Typography',
    desc: 'Every letterform considered. A curated type system that adapts to your voice while maintaining structural clarity across all touchpoints.',
    icon: 'Aa',
  },
  {
    number: '02',
    title: 'Spatial Layouts',
    desc: 'Break free from the grid. Compose with intention — overlapping, asymmetric, and breathing — so that structure becomes expression.',
    icon: '⬡',
  },
  {
    number: '03',
    title: 'Motion Language',
    desc: 'Choreograph interactions that feel inevitable. Micro-animations that guide without distraction, and transitions that delight.',
    icon: '◎',
  },
  {
    number: '04',
    title: 'Colour Intelligence',
    desc: 'Palettes that carry emotional weight. From dominant anchors to subtle accents — colour that communicates before words do.',
    icon: '◐',
  },
]

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="features__header">
        <p className="section-label">What we offer</p>
        <h2 className="features__title">
          The tools of a<br /><em>master craftsman</em>
        </h2>
        <p className="features__subtitle">
          Lumière brings studio-grade design capabilities<br />
          directly into your workflow.
        </p>
      </div>

      <div className="features__grid">
        {features.map((f) => (
          <div className="feature-card" key={f.number}>
            <div className="feature-card__top">
              <span className="feature-card__number">{f.number}</span>
              <span className="feature-card__icon">{f.icon}</span>
            </div>
            <h3 className="feature-card__title">{f.title}</h3>
            <p className="feature-card__desc">{f.desc}</p>
            <div className="feature-card__line"></div>
          </div>
        ))}
      </div>
    </section>
  )
}
