import Experience from '../components/Experience'
import { leadership } from '../data/content'

export default function ProfessionalDevelopment() {
  return (
    <>
      <h1 className="page-title">Leadership <i>and awards</i></h1>
      <Experience entries={leadership} />
      <section className="record">
        <div><h2>Academic honors</h2><p className="meta">University of Cincinnati</p></div>
        <div className="roles">
          <article><p className="meta">April 2026</p><h3>Mantei/Mae Award</h3><p>Recognized by the computer science department for academic achievement and leadership.</p></article>
          <article><p className="meta">2023–2025</p><h3>Dean’s List</h3><p>Fall 2023, spring 2024, spring 2025, and fall 2025.</p></article>
        </div>
      </section>
    </>
  )
}
