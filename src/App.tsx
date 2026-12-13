import { FlagBar } from './components/brand/FlagBar';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { SkipLink } from './components/layout/SkipLink';
import { BeliefQuote } from './components/sections/BeliefQuote';
import { Challenges } from './components/sections/Challenges';
import { GetInvolved } from './components/sections/GetInvolved';
import { Hero } from './components/sections/Hero';
import { MakhandaCaseStudy } from './components/sections/MakhandaCaseStudy';
import { Mission } from './components/sections/Mission';
import { NationalStat } from './components/sections/NationalStat';
import { Partners } from './components/sections/Partners';
import { Team } from './components/sections/Team';
import { UpdateToast } from './components/ui/UpdateToast';

export default function App() {
  return (
    <>
      <SkipLink />
      <FlagBar />
      <Header />
      <main id="top" tabIndex={-1} className="scroll-mt-20 focus:outline-hidden">
        <Hero />
        <NationalStat />
        <MakhandaCaseStudy />
        <Mission />
        <Challenges />
        <Partners />
        <BeliefQuote />
        <GetInvolved />
        <Team />
      </main>
      <Footer />
      <UpdateToast />
    </>
  );
}
