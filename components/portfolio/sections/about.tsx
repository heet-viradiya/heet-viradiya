import { portfolioData } from "../data"
import { Words } from "./words"

const { profile } = portfolioData

export function About() {
  return (
    <section id="about" className="editorial-about editorial-section">
      <div className="section-kicker">
        <span>(01)</span>
        <span>About the approach</span>
      </div>
      <div className="about-grid">
        <p className="about-lede">
          <Words>
            I build digital products that are useful, clear, and made to last.
          </Words>
        </p>
        <div className="about-copy">
          <p>
            <Words>
              From academic systems to community platforms, I turn complex
              requirements into focused experiences.
            </Words>
          </p>
          <p>
            My work sits between product thinking, thoughtful interfaces, and
            reliable full-stack engineering.
          </p>
          <p className="availability-note">
            <span className="status-pulse" /> {profile.availability}
          </p>
        </div>
      </div>
    </section>
  )
}
