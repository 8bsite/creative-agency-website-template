import type { CSSProperties } from 'react';

/** contact: contact: the main email as a width-filling line, four ruled desks with names, emails, phones, addresses */
export default function Contact() {
  return (
    <section className="contact" id="contact" data-8b-section="contact">
      <h2 className="m-text-2" data-8b-motion="trail">Tell us what should stay</h2>
      <p className="contact__mailbox" data-8b-motion="rise">
        <a data-8b-placeholder="email" className="contact__mail m-text-4 m-link" href="mailto:hello@sillage.example" style={{ '--len': "21" } as CSSProperties}>hello@sillage.example</a>
      </p>
      <div className="contact__desks" data-8b-items=":scope > div">
        <div className="contact__desk" data-8b-motion="rule">
          <h3 className="m-text-3">New business</h3>
          <p>Clara Vidal, managing partner</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@sillage.example">hello@sillage.example</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+33100000000">+33 1 00 00 00 00</a>
        </div>
        <div className="contact__desk" data-8b-motion="rule">
          <h3 className="m-text-3">Studio bookings</h3>
          <p>Julien Ferreira, studio manager</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:studio@sillage.example">studio@sillage.example</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+33100000001">+33 1 00 00 00 01</a>
        </div>
        <div className="contact__desk" data-8b-motion="rule">
          <h3 className="m-text-3">Careers &amp; press</h3>
          <p>Portfolios and press requests are read every Friday.</p>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:jobs@sillage.example">jobs@sillage.example</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:press@sillage.example">press@sillage.example</a>
        </div>
        <div className="contact__desk" data-8b-motion="rule">
          <h3 className="m-text-3">Visit</h3>
          <p>Office — 1 rue de l’Exemple, 75003 Paris</p>
          <p>Studio — 2 rue de l’Exemple, 93100 Montreuil</p>
        </div>
      </div>
    </section>
  );
}
