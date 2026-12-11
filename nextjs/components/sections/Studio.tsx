/** studio: a space for hire: large photo, text, five ruled spec rows and a booking button */
export default function Studio() {
  return (
    <section className="studio" id="studio" data-8b-section="studio">
      <figure className="studio__photo" data-8b-motion="cut">
        <img src="https://images.unsplash.com/photo-1617463874381-85b513b3e991?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGhvdG9ncmFwaHklMjBzdHVkaW8lMjBlbXB0eXxlbnwxfDB8fHwxNzkxMjA5NTQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=960&amp;q=60" width="1600" height="1067" alt="A white photo studio with an infinity cove, two softboxes on stands and a desk by the window" loading="lazy" />
      </figure>
      <div className="studio__text">
        <h2 className="m-text-2" data-8b-motion="trail">Studio Sillage, Montreuil</h2>
        <p data-8b-motion="rise">Six hundred square metres of stage, workshop and rooftop, ten minutes from Paris. Our own productions shoot here — so can yours.</p>
        <dl className="studio__specs" data-8b-items=":scope > div">
          <div className="studio__spec" data-8b-motion="rule">
            <dt className="m-text-3">Cyclorama</dt>
            <dd className="m-text-7">12 × 8 m infinity cove, 6 m clear height, white or pre-lit colour</dd>
          </div>
          <div className="studio__spec" data-8b-motion="rule">
            <dt className="m-text-3">Rooftop</dt>
            <dd className="m-text-7">140 m² of north-facing daylight above the city</dd>
          </div>
          <div className="studio__spec" data-8b-motion="rule">
            <dt className="m-text-3">Workshop</dt>
            <dd className="m-text-7">Set build, paint shop and prop storage on the same floor</dd>
          </div>
          <div className="studio__spec" data-8b-motion="rule">
            <dt className="m-text-3">Grip &amp; light</dt>
            <dd className="m-text-7">A full house kit with in-house technicians</dd>
          </div>
          <div className="studio__spec" data-8b-motion="rule">
            <dt className="m-text-3">Kitchen</dt>
            <dd className="m-text-7">Chef-led catering for crews of up to sixty</dd>
          </div>
        </dl>
        <p>
          <a data-8b-placeholder="email" className="m-btn" href="mailto:studio@sillage.example?subject=Studio%20booking">
            <span className="m-btn__label">Book the studio</span>
          </a>
        </p>
      </div>
    </section>
  );
}
