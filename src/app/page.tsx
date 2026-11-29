import { About } from "../components/about";
import { Contact } from "../components/contact";
import { Faq } from "../components/faq";
import { Hero } from "../components/hero";
import { Manifesto } from "../components/manifesto";
import { Portfolio } from "../components/portfolio";
import { Process } from "../components/process";
import { Services } from "../components/services";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { Ticker } from "../components/ticker";
import { WhoIWorkWith } from "../components/who-i-work-with";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <Hero />
        <Ticker />
        <Portfolio />
        <About />
        <Services />
        <WhoIWorkWith />
        <Process />
        <Manifesto />
        <Faq />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
