export default function Experience({ entries }) {
  return entries.map(({ organization, location, roles }) => (
    <section className="record" key={organization}>
      <div>
        <h2>{organization}</h2>
        <p className="meta">{location}</p>
      </div>
      <div className="roles">
        {roles.map(role => (
          <article key={role.title}>
            <p className="meta">{role.dates}</p>
            <h3>{role.title}</h3>
            {role.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </article>
        ))}
      </div>
    </section>
  ))
}
