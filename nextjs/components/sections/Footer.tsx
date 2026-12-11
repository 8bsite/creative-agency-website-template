import type { CSSProperties } from 'react';

/** footer: the SILLAGE wordmark again, copyright, social links and the Design: 8B credit (animation: scene:footer) */
export default function Footer() {
  return (
    <footer className="footer" id="footer" data-8b-section="footer">
      <p className="footer__mark">
        <span className="u-hidden">Sillage</span>
        {" "}
        <span className="m-mark" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}>
          <span className="m-mark__glyph">
            <span className="m-mark__ink" data-glyph="S">S</span>
          </span>
          <span className="m-mark__glyph">
            <span className="m-mark__ink" data-glyph="I">I</span>
          </span>
          <span className="m-mark__glyph">
            <span className="m-mark__ink" data-glyph="L">L</span>
          </span>
          <span className="m-mark__glyph">
            <span className="m-mark__ink" data-glyph="L">L</span>
          </span>
          <span className="m-mark__glyph">
            <span className="m-mark__ink" data-glyph="A">A</span>
          </span>
          <span className="m-mark__glyph">
            <span className="m-mark__ink" data-glyph="G">G</span>
          </span>
          <span className="m-mark__glyph">
            <span className="m-mark__ink" data-glyph="E">E</span>
          </span>
        </span>
      </p>
      <div className="footer__row">
        <p className="m-text-3">© 2026 Sillage. Paris — Montreuil. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <ul className="footer__links m-text-3">
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.linkedin.com/">LinkedIn</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://vimeo.com/">Vimeo</a>
          </li>
          <li>
            <a className="m-link" href="#hero">Back to top</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
