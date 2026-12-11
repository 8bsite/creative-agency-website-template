import Nav from '@/components/sections/Nav';
import Hero from '@/components/sections/Hero';
import Manifesto from '@/components/sections/Manifesto';
import Works from '@/components/sections/Works';
import Feature from '@/components/sections/Feature';
import Clients from '@/components/sections/Clients';
import Expertise from '@/components/sections/Expertise';
import Method from '@/components/sections/Method';
import Studio from '@/components/sections/Studio';
import Crew from '@/components/sections/Crew';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Works />
        <Feature />
        <Clients />
        <Expertise />
        <Method />
        <Studio />
        <Crew />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
