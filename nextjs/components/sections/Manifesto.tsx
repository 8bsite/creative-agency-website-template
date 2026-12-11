import type { CSSProperties } from 'react';

/** manifesto: four width-filling statement lines, a lead, two paragraphs and a ruled line of six verbs (animation: scene:manifesto) */
export default function Manifesto() {
  return (
    <section className="manifesto" id="manifesto" data-8b-section="manifesto">
      <h2 className="manifesto__stack">
        <span className="manifesto__line m-text-4" style={{ '--len': "8" } as CSSProperties}>Not what</span>
        {" "}
        <span className="manifesto__line m-text-4" style={{ '--len': "13" } as CSSProperties}>a brand says.</span>
        {" "}
        <span className="manifesto__line m-text-4" style={{ '--len': "10" } as CSSProperties}>What stays</span>
        {" "}
        <span className="manifesto__line m-text-4" style={{ '--len': "12" } as CSSProperties}>in the room.</span>
      </h2>
      <div className="manifesto__body">
        <p className="manifesto__lead m-text-6" data-8b-motion="rise">Sillage is a creative agency and a production house under one roof.</p>
        <div className="manifesto__copy" data-8b-motion="rise">
          <p>We write the narrative, cast it, build it, shoot it, finish it and scale it — so the idea that leaves the strategy deck is the same one that reaches every screen, shelf and street.</p>
          <p>Strategists, producers, editors and retouchers share one floor and one standard of finish. Nothing is lost in a hand-over, because there is almost no hand-over.</p>
        </div>
      </div>
      <p className="manifesto__verbs m-text-3">
        <span>Write</span>
        <span>Cast</span>
        <span>Build</span>
        <span>Shoot</span>
        <span>Finish</span>
        <span>Scale</span>
      </p>
    </section>
  );
}
