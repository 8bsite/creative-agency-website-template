import type { CSSProperties } from 'react';

/** feature: one featured project on a full-screen stage: tags, giant title, client line, credits, button (demo: The Amber Hour) (animation: scene:feature) */
export default function Feature() {
  return (
    <section className="feature" id="feature" data-8b-section="feature">
      <div className="feature__stage">
        <div className="feature__frame">
          <img className="feature__img" src="https://images.unsplash.com/photo-1779398261180-9a8568c5a426?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b3JhbmdlJTIwZmFzaGlvbiUyMGVkaXRvcmlhbHxlbnwxfDB8fHwxNzkxMjA5NTIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" width="1600" height="1067" alt="Two models lie head to head in warm orange light, faces close, with glowing pink make-up" loading="lazy" />
        </div>
        <div className="feature__copy">
          <p className="feature__tags m-text-3">Campaign · Film · Content factory</p>
          <div className="feature__titlebox">
            <h2 className="feature__title m-text-4" style={{ '--len': "14" } as CSSProperties}>The Amber Hour</h2>
          </div>
          <p className="feature__client m-text-5">Ondine Parfums — a summer fragrance launch told in one warm hour of light</p>
          <ul className="feature__credits m-text-3" data-8b-items=":scope > li">
            <li>Narrative, casting and art direction</li>
            <li>Two shoot days at Studio Sillage</li>
            <li>212 assets for 14 markets</li>
            <li>Edit, colour, 3D and retouch in-house</li>
          </ul>
          {" "}
          <a data-8b-placeholder="email" className="feature__cta m-btn-2" href="mailto:hello@sillage.example?subject=The%20Amber%20Hour">
            <span className="m-btn-2__label">Request the case</span>
          </a>
        </div>
      </div>
    </section>
  );
}
