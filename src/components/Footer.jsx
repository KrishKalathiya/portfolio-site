import { contact } from '../data/content'

export default function Footer() {
  return (
    <footer id="contact" tabIndex="-1">
      <div className="wrap footer-inner">
        <div>
          <h2>Get in touch</h2>
          <a className="email-address" href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
        <div className="footer-links">
          <a href={contact.linkedin}>LinkedIn <span aria-hidden="true">↗</span></a>
          <a href={contact.github}>GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </footer>
  )
}
