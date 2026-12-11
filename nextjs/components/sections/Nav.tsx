'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: top bar: wordmark, two groups of section links; phone menu overlay with email and phone */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const changed = useRef(false);
  const focused = useRef(false);

  // Opening stops the smooth wheel scrolling and focuses Close; closing restarts it and focuses the toggle.
  useEffect(() => {
    if (!changed.current) { changed.current = true; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus({ preventScroll: true }); }
    else { window.motionKit?.wheel?.start(); if (!focused.current) toggle.current?.focus({ preventScroll: true }); }
    focused.current = false;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="nav" id="navigation" data-8b-section="navigation" data-solid={solid ? '' : undefined}>
      <nav className="nav__bar" aria-label="Main">
        <a className="m-link-2" href="#hero">Sillage</a>
        {" "}
        <ul className="nav__list">
          <li>
            <a className="m-link-2" href="#works">Work</a>
          </li>
          <li>
            <a className="m-link-2" href="#expertise">Expertise</a>
          </li>
          <li>
            <a className="m-link-2" href="#method">Method</a>
          </li>
        </ul>
        <ul className="nav__list nav__list--end">
          <li>
            <a className="m-link-2" href="#studio">Studio</a>
          </li>
          <li>
            <a className="m-link-2" href="#crew">People</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Contact</a>
          </li>
        </ul>
        {" "}
        <button className="nav__toggle m-btn-3" type="button" aria-expanded={open} aria-controls="nav-menu" ref={toggle} onClick={() => setOpen(true)}>
          <span className="m-btn-3__label">Menu</span>
        </button>
      </nav>
      <div className="nav__menu" id="nav-menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) { focused.current = true; toggle.current?.focus({ preventScroll: true }); setOpen(false); } }}>
        <div className="nav__menu-head">
          <span className="m-text-3">Sillage</span>
          {" "}
          <button className="nav__close m-btn-3" type="button" ref={closeButton} onClick={() => setOpen(false)}>
            <span className="m-btn-3__label">Close</span>
          </button>
        </div>
        <ul className="nav__menu-list">
          <li>
            <a className="m-link-2" href="#works">Work</a>
          </li>
          <li>
            <a className="m-link-2" href="#expertise">Expertise</a>
          </li>
          <li>
            <a className="m-link-2" href="#method">Method</a>
          </li>
          <li>
            <a className="m-link-2" href="#studio">Studio</a>
          </li>
          <li>
            <a className="m-link-2" href="#crew">People</a>
          </li>
          <li>
            <a className="m-link-2" href="#contact">Contact</a>
          </li>
        </ul>
        <div className="nav__menu-foot">
          <a data-8b-placeholder="email" className="m-link m-text-3" href="mailto:hello@sillage.example">hello@sillage.example</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link m-text-3" href="tel:+33100000000">+33 1 00 00 00 00</a>
        </div>
      </div>
    </header>
  );
}
