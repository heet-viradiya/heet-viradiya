import { portfolioData } from "../data"
import { Words } from "./words"

const { skillGroups } = portfolioData

export function Skills() {
  return (
    <section id="values" className="editorial-values editorial-section">
      <div className="section-kicker">
        <span>(03)</span>
        <span>Tools I use</span>
      </div>
      <div className="values-grid">
        <p className="values-lede">
          <Words>Good work is a balance of precision and curiosity.</Words>
        </p>
        <div className="skill-columns">
          {skillGroups.map((group) => (
            <div className="skill-group" key={group.label}>
              <p>{group.label}</p>
              {group.items.map((skill, i) => (
                <div className="skill-line" key={skill} tabIndex={0}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{skill}</strong>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
