import { Link } from 'react-router-dom'
import { engineeringProjects, softwareProjects } from '../data/content'

export function EngineeringProjects({ detailed = false }) {
  return engineeringProjects.map(project => (
    <article className="record project" key={project.id} id={detailed ? project.id : undefined} tabIndex={detailed ? -1 : undefined}>
      <div className="project-credit">
        <p>{project.organization}</p>
        <p className="meta">{project.dates}</p>
      </div>
      <div>
        <h3>
          {detailed ? project.title : <Link to={`/projects#${project.id}`}>{project.title} <span aria-hidden="true">→</span></Link>}
        </h3>
        <p>{detailed ? project.details : project.summary}</p>
        {detailed && <p className="methods">{project.methods}</p>}
      </div>
    </article>
  ))
}

export function SoftwareProjects() {
  return softwareProjects.map(project => (
    <article className="record" key={project.title}>
      <div><h3>{project.title}</h3><p className="meta">{project.event}</p></div>
      <div>
        <p>{project.description}</p>
        <div className="inline-links">
          {project.links.map(([label, url]) => <a key={url} href={url}>{label} <span aria-hidden="true">↗</span></a>)}
        </div>
      </div>
    </article>
  ))
}
