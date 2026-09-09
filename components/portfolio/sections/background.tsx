import { portfolioData } from "../data"

const { experience } = portfolioData

export function Background() {
  return (
    <section id="background" className="editorial-background editorial-section">
      <div className="section-kicker">
        <span>(04)</span>
        <span>Background</span>
      </div>
      <div className="background-list">
        {experience.map((item) => (
          <div className="background-row" key={item.year}>
            <span>{item.year}</span>
            <strong>{item.role}</strong>
            <span>{item.place}</span>
          </div>
        ))}
      </div>
      <div className="proof-row">
        <span>Built with</span>
        <strong>Next.js · React · TypeScript · AI</strong>
        <span>Delivered with care</span>
      </div>
    </section>
  )
}
