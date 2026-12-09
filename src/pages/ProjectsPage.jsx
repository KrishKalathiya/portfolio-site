import { EngineeringProjects, SoftwareProjects } from '../components/Projects'

export default function ProjectsPage() {
  return (
    <>
      <h1 className="page-title">Projects</h1>
      <section className="section">
        <h2>Vehicle systems</h2>
        <EngineeringProjects detailed />
      </section>
      <section className="section">
        <h2>Software projects</h2>
        <SoftwareProjects />
      </section>
    </>
  )
}
