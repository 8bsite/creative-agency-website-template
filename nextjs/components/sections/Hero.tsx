import type { CSSProperties } from 'react';
import PausableSection from '@/components/ui/PausableSection';

/** hero: first screen: width-filling cut wordmark, a ruled info line, a full-bleed campaign photo (demo: SILLAGE) (animation: scene:hero) */
export default function Hero() {
  return (
    <PausableSection className="hero" id="hero" data-8b-section="hero">
      <h1 className="hero__title">
        <span className="u-hidden">Sillage — creative agency and production house</span>
        {" "}
        <span className="m-mark" aria-hidden="true" style={{ '--len': "7" } as CSSProperties}>
          <span className="m-mark__glyph" style={{ '--hero-i': "0" } as CSSProperties}>
            <span className="m-mark__ink" data-glyph="S">S</span>
          </span>
          <span className="m-mark__glyph" style={{ '--hero-i': "1" } as CSSProperties}>
            <span className="m-mark__ink" data-glyph="I">I</span>
          </span>
          <span className="m-mark__glyph" style={{ '--hero-i': "2" } as CSSProperties}>
            <span className="m-mark__ink" data-glyph="L">L</span>
          </span>
          <span className="m-mark__glyph" style={{ '--hero-i': "3" } as CSSProperties}>
            <span className="m-mark__ink" data-glyph="L">L</span>
          </span>
          <span className="m-mark__glyph" style={{ '--hero-i': "4" } as CSSProperties}>
            <span className="m-mark__ink" data-glyph="A">A</span>
          </span>
          <span className="m-mark__glyph" style={{ '--hero-i': "5" } as CSSProperties}>
            <span className="m-mark__ink" data-glyph="G">G</span>
          </span>
          <span className="m-mark__glyph" style={{ '--hero-i': "6" } as CSSProperties}>
            <span className="m-mark__ink" data-glyph="E">E</span>
          </span>
        </span>
      </h1>
      <div className="hero__info">
        <p className="m-text-3">Creative agency + production house</p>
        <p className="hero__tagline m-text-3">The part of a brand that stays in the room.</p>
        {" "}
        <a className="hero__go m-link m-text-3" href="#works">See the work</a>
      </div>
      <figure className="hero__media">
        <div className="hero__media-in">
          <div className="hero__push">
            <div className="hero__drift">
              <img src="https://images.unsplash.com/photo-1662532577856-e8ee8b138a8b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZmFzaGlvbiUyMGVkaXRvcmlhbHxlbnwxfDB8fHwxNzkxMjA5NDY1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" width="1600" height="1085" alt="A model in a red tailored suit sits with her legs wide against a clear blue sky" fetchPriority="high" />
            </div>
          </div>
        </div>
        <figcaption className="hero__caption m-text-3">Halcyon — Red Season, campaign film</figcaption>
      </figure>
    </PausableSection>
  );
}
