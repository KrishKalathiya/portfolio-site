import Experience from '../components/Experience'
import { experience } from '../data/content'

export default function Work() {
  return (
    <>
      <h1 className="page-title">Experience</h1>
      <Experience entries={experience} />
    </>
  )
}
