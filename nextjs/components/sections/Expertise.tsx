/** expertise: dark section: a portrait and five ruled service rows, each with a title and tags (animation: scene:expertise) */
export default function Expertise() {
  return (
    <section className="expertise" id="expertise" data-8b-section="expertise">
      <div className="expertise__head">
        <h2 className="m-text-2" data-8b-motion="trail">Five rooms. One roof.</h2>
        <p className="m-text-6" data-8b-motion="rise">From the first strategy line to the last retouched frame, every discipline works on the same floor — so nothing is lost between the brief and the screen.</p>
      </div>
      <div className="expertise__body">
        <figure className="expertise__portrait">
          <div className="expertise__portrait-in">
            <img src="https://images.unsplash.com/photo-1618566105831-d604c45a7316?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHByb2ZpbGUlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxMjA5NTA0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="2133" alt="Black and white profile of a man with curly hair looking up out of deep shadow" loading="lazy" />
          </div>
        </figure>
        <ol className="expertise__rows" data-8b-items=":scope > li">
          <li className="expertise__row">
            <h3 className="m-text-5">Narrative &amp; brand</h3>
            <ul className="expertise__tags m-text-3">
              <li>Brand platforms</li>
              <li>Creative strategy</li>
              <li>Campaign concepts</li>
              <li>Launch planning</li>
              <li>Tone of voice</li>
            </ul>
          </li>
          <li className="expertise__row">
            <h3 className="m-text-5">Social &amp; culture</h3>
            <ul className="expertise__tags m-text-3">
              <li>Social strategy</li>
              <li>Editorial calendars</li>
              <li>Talent &amp; creators</li>
              <li>Cultural partnerships</li>
              <li>Community content</li>
            </ul>
          </li>
          <li className="expertise__row">
            <h3 className="m-text-5">Production &amp; content factory</h3>
            <ul className="expertise__tags m-text-3">
              <li>Film &amp; photo production</li>
              <li>Content factories</li>
              <li>Live production</li>
              <li>AI-assisted workflows</li>
              <li>Casting</li>
            </ul>
          </li>
          <li className="expertise__row">
            <h3 className="m-text-5">Post, 3D &amp; motion</h3>
            <ul className="expertise__tags m-text-3">
              <li>Edit &amp; finishing</li>
              <li>3D product imagery</li>
              <li>Motion design</li>
              <li>Colour grading</li>
              <li>Beauty retouch</li>
            </ul>
          </li>
          <li className="expertise__row">
            <h3 className="m-text-5">Studio &amp; set</h3>
            <ul className="expertise__tags m-text-3">
              <li>Cyclorama stage</li>
              <li>Set design &amp; build</li>
              <li>Grip &amp; lighting</li>
              <li>Rooftop daylight</li>
              <li>Crew catering</li>
            </ul>
          </li>
        </ol>
      </div>
      <div className="expertise__more">
        <a className="m-btn-2" href="#contact">
          <span className="m-btn-2__label">Brief the house</span>
        </a>
      </div>
    </section>
  );
}
