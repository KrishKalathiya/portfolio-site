import { Link } from 'react-router-dom'
import portrait from '../assets/cropped.jpg'
import { EngineeringProjects } from '../components/Projects'
import { contact } from '../data/content'

export default function Home() {
  return (
    <>
      <section className="hero" id="hero" aria-labelledby="name">
        <div className="identity">
          <h1 id="name">Krish Kalathiya</h1>
          <p>Automotive software engineer</p>
        </div>
        <div className="hero-copy">
          <p className="intro">I write powertrain software for the University of Cincinnati’s electric Formula SAE car. Across three co-ops at Bendix, I built simulations and test tools for commercial vehicle braking systems.</p>
          <div className="hero-links">
            <Link id="work" to="/work">View experience <span aria-hidden="true">→</span></Link>
            <a href={`mailto:${contact.email}`}>Email me <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <img className="portrait" src={portrait} alt="Krish Kalathiya" width="1689" height="1689" fetchPriority="high" />
      </section>

      <section className="section" id="projects">
        <div className="section-heading">
          <h2>Selected work</h2>
          <Link className="text-link" to="/projects">All projects <span aria-hidden="true">→</span></Link>
        </div>
        <EngineeringProjects />
      </section>

      <section className="about record" id="about">
        <div><h2>Education</h2></div>
        <div><h3>B.S. in Computer Science</h3>
          <p className="meta">University of Cincinnati · Expected May 2027</p>
          <p>My coursework includes computer vision, distributed systems, and engineering data visualization. Outside the classroom, I lead UC’s ACM chapter and direct RevolutionUC.</p>
          <Link className="text-link" to="/professional-development">Leadership and awards <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  )
}
