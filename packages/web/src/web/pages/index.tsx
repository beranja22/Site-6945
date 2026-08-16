import { About } from "../components/site/about";
import { Contact } from "../components/site/contact";
import { Footer } from "../components/site/footer";
import { Gallery } from "../components/site/gallery";
import { Hero } from "../components/site/hero";
import { MenuSectionBlock } from "../components/site/menu-section";
import { Nav } from "../components/site/nav";
import { Pillars } from "../components/site/pillars";
import { Reviews } from "../components/site/reviews";

function Index() {
  return (
    <div className="min-h-screen bg-char">
      <Nav />
      <main>
        <Hero />
        <Pillars />
        <About />
        <MenuSectionBlock />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default Index;
