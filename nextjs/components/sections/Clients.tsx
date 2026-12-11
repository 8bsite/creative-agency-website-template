/** clients: a looping row of client names set in the wordmark face (animation: scene:clients) */
export default function Clients() {
  return (
    <section className="clients" id="clients" data-8b-section="clients">
      <div className="clients__head">
        <h2 className="m-text-2" data-8b-motion="trail">Houses we keep company with</h2>
        <p className="m-text-7">Fragrance, beauty, jewellery, fashion and watchmaking houses — some for one launch, most for years.</p>
      </div>
      <div className="clients__row">
        <ul className="clients__track" aria-label="Clients" data-8b-items=":scope > li" data-row-loop="">
          <li className="clients__name m-text-4">Ondine Parfums</li>
          <li className="clients__name m-text-4">Halcyon</li>
          <li className="clients__name m-text-4">Maison Orrel</li>
          <li className="clients__name m-text-4">Atelier Vauque</li>
          <li className="clients__name m-text-4">Northe</li>
          <li className="clients__name m-text-4">Lumen &amp; Ash</li>
          <li className="clients__name m-text-4">Brunner Genève</li>
          <li className="clients__name m-text-4">Casa Albar</li>
          <li className="clients__name m-text-4">Kestrel</li>
          <li className="clients__name m-text-4">Vellum</li>
        </ul>
      </div>
    </section>
  );
}
