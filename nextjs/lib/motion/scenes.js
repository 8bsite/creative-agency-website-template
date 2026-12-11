// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:works
  motionKit.scene("works", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    document.querySelector("#works .works__grid > li:nth-of-type(1) > .works__plate > .works__frame").before(...Array.from({ length: 2 }, (_, i) => make("span", { class: `works__echo works__echo-${-2 + i}`, "aria-hidden": "true" })));
    document.querySelector("#works .works__grid > li:nth-of-type(2) > .works__plate > .works__frame").before(...Array.from({ length: 2 }, (_, i) => make("span", { class: `works__echo works__echo-${-2 + i}`, "aria-hidden": "true" })));
    document.querySelector("#works .works__grid > li:nth-of-type(3) > .works__plate > .works__frame").before(...Array.from({ length: 2 }, (_, i) => make("span", { class: `works__echo works__echo-${-2 + i}`, "aria-hidden": "true" })));
    document.querySelector("#works .works__grid > li:nth-of-type(4) > .works__plate > .works__frame").before(...Array.from({ length: 2 }, (_, i) => make("span", { class: `works__echo works__echo-${-2 + i}`, "aria-hidden": "true" })));
    document.querySelector("#works .works__grid > li:nth-of-type(5) > .works__plate > .works__frame").before(...Array.from({ length: 2 }, (_, i) => make("span", { class: `works__echo works__echo-${-2 + i}`, "aria-hidden": "true" })));
    document.querySelector("#works .works__grid > li:nth-of-type(6) > .works__plate > .works__frame").before(...Array.from({ length: 2 }, (_, i) => make("span", { class: `works__echo works__echo-${-2 + i}`, "aria-hidden": "true" })));
    document.querySelector("#works .works__grid > li:nth-of-type(7) > .works__plate > .works__frame").before(...Array.from({ length: 2 }, (_, i) => make("span", { class: `works__echo works__echo-${-2 + i}`, "aria-hidden": "true" })));
    document.querySelector("#works .works__grid > li:nth-of-type(8) > .works__plate > .works__frame").before(...Array.from({ length: 2 }, (_, i) => make("span", { class: `works__echo works__echo-${-2 + i}`, "aria-hidden": "true" })));
  });

  // scene-script:clients
  motionKit.scene('clients', () => {
    const track = document.querySelector('#clients [data-row-loop]');
    if (!track || !track.children.length) throw new Error('clients: row missing');
    [...track.children].forEach(item => {
      const copy = item.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.append(copy);
    });
  });

  // scene-script:method
  motionKit.scene('method', () => {
    const section = document.getElementById('method');
    const track = section.querySelector('.method__track');
    const frames = [...track.querySelectorAll('.method__frame')];
    if (!section.querySelector('.method__stage') || !frames.length) throw new Error('method: stage or frames missing');
    motionKit.measure(() => {
      const room = section.clientWidth - parseFloat(getComputedStyle(section).paddingLeft) * 2;
      const distance = Math.max(0, track.scrollWidth - room);
      motionKit.set(section, { '--method-distance': `${distance}px`, '--method-d': distance, '--method-w': innerWidth });
      frames.forEach(frame => motionKit.set(frame, { '--method-x': motionKit.box(frame).x }));
    });
  });

  // scene-script:crew
  motionKit.scene('crew', () => {
    const grid = document.querySelector('#crew .crew__grid');
    const cards = [...grid.querySelectorAll('.crew__card')];
    if (!cards.length) throw new Error('crew: cards missing');
    motionKit.measure(() => {
      const box = motionKit.box(grid), first = motionKit.box(cards[0]);
      const x = box.x + box.w / 2, y = first.y + first.h * .45;
      cards.forEach(card => {
        const own = motionKit.box(card);
        motionKit.set(card, { '--crew-dx': `${x - own.x - own.w / 2}px`, '--crew-dy': `${y - own.y - own.h * .45}px` });
      });
    });
  });
}
