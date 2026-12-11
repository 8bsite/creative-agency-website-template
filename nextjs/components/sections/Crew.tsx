import type { CSSProperties } from 'react';

/** crew: team: six portraits with names and roles, and a hiring line (animation: scene:crew) */
export default function Crew() {
  return (
    <section className="crew" id="crew" data-8b-section="crew">
      <div className="crew__head">
        <h2 className="m-text-2" data-8b-motion="trail">The people in the room</h2>
        <p className="m-text-7">Forty-two strategists, producers, editors and retouchers on one floor. We hire for taste, and for patience.</p>
      </div>
      <ul className="crew__grid" data-8b-items=":scope > li" data-8b-fixed="6">
        <li className="crew__card" style={{ '--crew-li-crew-card-rotate-from': "-3deg" } as CSSProperties}>
          <figure className="crew__photo">
            <img src="https://images.unsplash.com/photo-1681455098628-ba27cc8a1b29?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bW9ub2Nocm9tZSUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXwxfHx8MTc5MTIwOTU1OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" width="1600" height="2400" alt="Black and white portrait of a woman with shoulder-length hair in a dark coat" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Élise Marchetti</h3>
          <p className="m-text-7">Founder, executive creative director</p>
        </li>
        <li className="crew__card" style={{ '--crew-li-crew-card-rotate-from': "4.4deg" } as CSSProperties}>
          <figure className="crew__photo">
            <img src="https://images.unsplash.com/photo-1587397845856-e6cf49176c70?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bW9ub2Nocm9tZSUyMHBvcnRyYWl0JTIwbWFufGVufDF8MXx8fDE3OTEyMDk1NTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" width="1600" height="2400" alt="Black and white portrait of a young man with a shaved head in a dark crew-neck" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Tomasz Wren</h3>
          <p className="m-text-7">Head of production</p>
        </li>
        <li className="crew__card" style={{ '--crew-li-crew-card-rotate-from': "-5.8deg" } as CSSProperties}>
          <figure className="crew__photo">
            <img src="https://images.unsplash.com/photo-1639572495229-92f12489b356?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bW9ub2Nocm9tZSUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXwxfHx8MTc5MTIwOTU1OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" width="1600" height="2400" alt="Black and white portrait of a woman with an afro looking back over her bare shoulder" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Adaeze Okafor</h3>
          <p className="m-text-7">Social &amp; culture director</p>
        </li>
        <li className="crew__card" style={{ '--crew-li-crew-card-rotate-from': "7.2deg" } as CSSProperties}>
          <figure className="crew__photo">
            <img src="https://images.unsplash.com/photo-1701721865389-9935778b40e3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bW9ub2Nocm9tZSUyMHBvcnRyYWl0JTIwbWFufGVufDF8MXx8fDE3OTEyMDk1NTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=450&amp;q=60" width="1600" height="2400" alt="Black and white portrait of an older man with a white moustache in a work shirt" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Henri Paz</h3>
          <p className="m-text-7">Director of photography</p>
        </li>
        <li className="crew__card" style={{ '--crew-li-crew-card-rotate-from': "-8.6deg" } as CSSProperties}>
          <figure className="crew__photo">
            <img src="https://images.unsplash.com/photo-1610804860619-b80031503734?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bW9ub2Nocm9tZSUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXwxfHx8MTc5MTIwOTU1OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" width="1600" height="2000" alt="Black and white portrait of a woman with long dark hair turning toward the light" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Noor Haddad</h3>
          <p className="m-text-7">Head of post-production &amp; 3D</p>
        </li>
        <li className="crew__card" style={{ '--crew-li-crew-card-rotate-from': "10deg" } as CSSProperties}>
          <figure className="crew__photo">
            <img src="https://images.unsplash.com/photo-1609797623185-9a0d472c827f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bW9ub2Nocm9tZSUyMHBvcnRyYWl0JTIwbWFufGVufDF8MXx8fDE3OTEyMDk1NTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" width="1600" height="2223" alt="Black and white profile of a man in a leather jacket in a dark stairwell" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Julien Ferreira</h3>
          <p className="m-text-7">Studio manager</p>
        </li>
      </ul>
      <p className="crew__more m-text-3">We are hiring producers, retouchers and strategists — <a data-8b-placeholder="email" className="m-link" href="mailto:jobs@sillage.example">jobs@sillage.example</a></p>
    </section>
  );
}
