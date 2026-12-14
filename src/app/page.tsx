import { About } from "../components/about";
import { Contact } from "../components/contact";
import { Faq } from "../components/faq";
import { Hero } from "../components/hero";
import { MarqueeStrip } from "../components/marquee-strip";
import { Portfolio } from "../components/portfolio";
import { Process } from "../components/process";
import { Services } from "../components/services";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { Testimonials } from "../components/testimonials";
import { Tools } from "../components/tools";
import { WhoIWorkWith } from "../components/who-i-work-with";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <MarqueeStrip />
        <Portfolio />
        <About />
        <Services />
        <WhoIWorkWith />
        <Process />
        <Tools />
        <Testimonials />
        <Faq />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
