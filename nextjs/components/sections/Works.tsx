'use client';

import { Fragment, useState, type CSSProperties } from 'react';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'campaign', label: 'Campaign' },
  { key: 'factory', label: 'Content factory' },
  { key: 'film', label: 'Film' },
  { key: 'social', label: 'Social' },
  { key: 'activation', label: 'Activation' }
];

const CARDS = [
  { tags: 'campaign', from: ['9.75px', '19.5px'], src: 'photo-1608721279136-cd41b752fa41?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBlcmZ1bWUlMjBib3R0bGV8ZW58MXwxfHx8MTc5MTIwOTQ4Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60', h: '2133', alt: 'A clear perfume bottle glowing blue in front of streaks of pink and violet light', kind: 'Campaign', title: 'Ondine Parfums — Night Bloom' },
  { tags: 'campaign social', from: ['0px', '0px'], src: 'photo-1548918901-9b31223c5c3a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3VuZ2xhc3NlcyUyMGVkaXRvcmlhbHxlbnwxfDF8fHwxNzkxMjA5NTU5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60', h: '2000', alt: 'A woman in white cat-eye sunglasses looks up against a teal wall', kind: 'Campaign, social', title: 'Halcyon Eyewear — White Noise' },
  { tags: 'factory', from: ['-9.75px', '-19.5px'], src: 'photo-1611826585949-b0ccabd2c1a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmVhdXR5JTIwbWFrZXVwJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTIwOTQ4M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60', h: '2400', alt: 'Close-up beauty portrait with a graphic winged liner and gloss lips under a black hat', kind: 'Content factory', title: 'Maison Orrel — Hard Line looks' },
  { tags: 'film', from: ['4.88px', '9.75px'], src: 'photo-1568251478083-32c27296c2c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGF1dGUlMjBjb3V0dXJlJTIwbW9kZWx8ZW58MXwwfHx8MTc5MTIwOTQ2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=60', h: '1102', alt: 'A model with crossed arms in a sculptural black leather dress with huge puffed sleeves', kind: 'Film', title: 'Atelier Vauque — Volume Studies' },
  { tags: 'activation', from: ['-9.75px', '-19.5px'], src: 'photo-1788499584620-0dc091a25743?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8amV3ZWxyeSUyMGVkaXRvcmlhbHxlbnwxfDF8fHwxNzkxMjA5NTAyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60', h: '2400', alt: 'A woman covers her face with a hand wearing a large silver beaded ring', kind: 'Activation', title: 'Northe Joaillerie — Ten Rings' },
  { tags: 'factory', from: ['9.75px', '19.5px'], src: 'photo-1733660227163-01bc46e0d7d7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cGVyZnVtZSUyMGJvdHRsZXxlbnwxfDF8fHwxNzkxMjA5NDgyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60', h: '2843', alt: 'A round amber perfume bottle with a gold cap resting on folds of champagne satin', kind: 'Content factory', title: 'Lumen & Ash — Gilt' },
  { tags: 'film campaign', from: ['0px', '0px'], src: 'photo-1788999423880-6e271d7323d3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGFuZGJhZyUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxMjA5NTAzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60', h: '2843', alt: 'A woman in a brown wool suit sits on a bench against a riveted copper wall holding a dark handbag', kind: 'Film, campaign', title: 'Casa Albar — Copper Line' },
  { tags: 'social activation', from: ['-9.75px', '-19.5px'], src: 'photo-1664076423411-e570cfdfcbed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3VuZ2xhc3NlcyUyMGVkaXRvcmlhbHxlbnwxfDF8fHwxNzkxMjA5NTU5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60', h: '2844', alt: 'A woman in long black gloves adjusts small black sunglasses, red lips and hoop earrings', kind: 'Social, activation', title: 'Kestrel — Hands On' }
];

const TEMPLATE = 'Showing {n} of {total} projects';

/** works: portfolio: a ruled filter bar over an asymmetric grid of eight projects, plus a reel button (animation: scene:works) */
export default function Works() {
  const [filter, setFilter] = useState('all');
  const [status, setStatus] = useState('');
  const isOn = (tags: string, key: string) => key === 'all' || tags.split(' ').includes(key);

  const choose = (key: string) => {
    const shown = CARDS.filter(card => isOn(card.tags, key)).length;
    setFilter(key);
    setStatus(TEMPLATE.replace('{n}', String(shown)).replace('{total}', String(CARDS.length)));
  };

  return (
    <section className="works" id="works" data-8b-section="works">
      <div className="works__head">
        <h2 className="m-text-2" data-8b-motion="trail">Selected work</h2>
        <p className="m-text-7">Eight stories from the last two seasons — campaigns, content factories, films and rooms people walked into.</p>
      </div>
      <div className="works__bar" role="group" aria-label="Filter projects by discipline" data-8b-items=":scope > button">
        {FILTERS.map((item, index) => (
          <Fragment key={item.key}>
            {index > 0 && " "}
            <button className="works__cell m-btn-3" type="button" aria-pressed={filter === item.key} data-filter={item.key} onClick={() => choose(item.key)}>
              <span className="m-btn-3__label">{item.label}</span>
            </button>
          </Fragment>
        ))}
      </div>
      <p className="works__status u-hidden" aria-live="polite" data-template={TEMPLATE}>{status}</p>
      <ul className="works__grid" data-8b-items=":scope > li" data-8b-fixed="8">
        {CARDS.map(card => (
          <li key={card.title} className="works__card" data-tags={card.tags} data-muted={isOn(card.tags, filter) ? undefined : ''} style={{ '--works-div-works-plate-span-works-echo-translate-from': card.from[0], '--works-div-works-plate-span-works-echo-translate-2-from': card.from[1] } as CSSProperties}>
            <div className="works__plate">
              <div className="works__frame">
                <img src={`https://images.unsplash.com/${card.src}`} width="1600" height={card.h} alt={card.alt} loading="lazy" />
              </div>
            </div>
            <p className="m-text-3">{card.kind}</p>
            <h3 className="m-text-5">{card.title}</h3>
          </li>
        ))}
      </ul>
      <div className="works__more">
        <a data-8b-placeholder="email" className="m-btn" href="mailto:hello@sillage.example?subject=Full%20reel">
          <span className="m-btn__label">Request the full reel</span>
        </a>
      </div>
    </section>
  );
}
