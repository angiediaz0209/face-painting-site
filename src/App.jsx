import { useState } from 'react';
import Header from './components/Header';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Clients from './components/Clients';
import About from './components/About';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import ChatWidget from './components/ChatWidget';
import Reveal from './components/Reveal';
import { MessageIcon, PaletteIcon, CalendarIcon, PlayIcon, InstagramIcon, MapPinIcon } from './components/Icons';
import heroIllustration from './assets/us/hero-illustration.webp';

// Hand-drawn accents from the mockup. Decorative, so hidden from screen readers.
function BrushUnderline({ className }) {
  return (
    <svg className={className} viewBox="0 0 300 16" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 11C70 4 180 2 296 8" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function Sparks({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M8 22 13 6M20 26 31 13M23 35 37 32" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

// Facts worth stating plainly, straight under the hero.
const facts = [
  ['Kid-safe paint', 'FDA-compliant, off with soap and water'],
  ['10–12 kids an hour', 'Even with detailed designs'],
  ['Free travel in Marin', 'Flat $35 to SF and Santa Rosa'],
];

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Booking happens entirely inside Sky's chat, so every booking entry point on
  // the page just opens her.
  const openBooking = () => setIsChatOpen(true);

  // True once the visitor has sent at least one message — their chat is saved and can be resumed.
  const hasConversation = (() => {
    try {
      return JSON.parse(localStorage.getItem('sky-chat-history') || '[]').some((m) => m.role === 'user');
    } catch {
      return false;
    }
  })();

  return (
    /* clip, not hidden: `overflow-x: hidden` computes `overflow-y: auto`, which
       makes this div a scroll container and stops the header sticking. */
    <div className="min-h-screen bg-white overflow-x-clip">
      <Header onGetQuote={() => setIsChatOpen(true)} />

      <main>
        {/* Hero. Paper ground shared with the header so the two read as one
            opening spread: words on the left, the illustration on the right.
            Below lg the text column dissolves (`contents`) so the picture can
            slot in under the headline and still show on the first screen. */}
        <section className="relative bg-paper text-berry overflow-hidden">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-12 sm:pt-8 lg:pt-6 lg:pb-16 grid lg:grid-cols-[1fr_1.1fr] items-center text-center lg:text-left lg:gap-4">
            <div className="contents lg:block">
              <h1 className="order-1 animate-fade-up-1 relative font-display font-extrabold text-berry text-[2.6rem] min-[400px]:text-[3rem] sm:text-[4.25rem] lg:text-[4.5rem] xl:text-[5.25rem] leading-[0.98] tracking-[-0.025em] mb-6 sm:mb-7">
                The Art <span className="font-semibold">of</span>
                <Sparks className="absolute -top-8 sm:-top-10 right-[4%] sm:right-[10%] lg:right-auto lg:left-[63%] w-9 h-9 sm:w-11 sm:h-11 text-sun" />
                <br />
                <span className="relative inline-block whitespace-nowrap">
                  Face Painting
                  <BrushUnderline className="absolute left-[12%] -bottom-3 sm:-bottom-4 w-[72%] h-3 sm:h-4 text-sun" />
                </span>
              </h1>

              <p className="order-3 animate-fade-up-2 font-body text-base sm:text-lg text-berry/80 leading-relaxed [text-wrap:balance] max-w-md mx-auto lg:mx-0 mb-7 sm:mb-9">
                Creative, professional and fun face painting for birthdays,
                schools, corporate events, festivals and more across the Bay Area.
              </p>

              <div className="order-4 animate-fade-up-3 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start w-full max-w-sm sm:max-w-none mx-auto lg:mx-0">
                <button onClick={openBooking} className="btn !text-base !px-7 !py-4 bg-brand text-white hover:bg-brand-dark shadow-lift">
                  <CalendarIcon className="w-5 h-5" />
                  Book your event
                </button>
                <a href="#gallery" className="btn !text-base !px-7 !py-4 border-[1.5px] border-berry text-berry hover:bg-berry hover:text-paper">
                  <PlayIcon className="w-4 h-4" />
                  See our work
                </a>
              </div>

              <p className="order-5 animate-fade-up-3 font-body text-sm text-berry/60 mt-5 sm:mt-6">
                Or text{' '}
                <a href="sms:4159919374" className="font-semibold text-berry hover:text-brand-deep transition-colors">
                  415-991-9374
                </a>
              </p>

              <div className="order-6 animate-fade-up-3 mt-8 sm:mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-3 text-berry">
                <a
                  href="https://www.instagram.com/facepaintingca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Face Painting California on Instagram"
                  className="hover:text-brand-deep transition-colors"
                >
                  <InstagramIcon className="w-6 h-6" />
                </a>
                <span className="hidden sm:block w-px h-8 bg-berry/20" aria-hidden="true" />
                <p className="flex items-center gap-2 whitespace-nowrap font-body text-[13px] sm:text-sm font-medium text-berry/80">
                  <MapPinIcon className="w-5 h-5 shrink-0 text-berry" />
                  Marin County · San Francisco · Santa Rosa
                </p>
              </div>
            </div>

            <div className="order-2 lg:order-none animate-fade-up-2 relative mb-6 lg:mb-0">
              <Sparks className="absolute top-[14%] left-[58%] w-9 h-9 text-sun hidden sm:block" />
              <img
                src={heroIllustration}
                alt="Illustration of the artist painting a pink butterfly on a smiling girl's face"
                width="1381"
                height="1139"
                className="w-full max-w-[300px] min-[400px]:max-w-[340px] sm:max-w-[440px] lg:max-w-none mx-auto"
              />
            </div>
          </div>
        </section>

        {/* The proof, in its own strip straight under the hero — the same slot
            the trust badges held. Light ground, so the labels carry in ink and
            the detail drops back to slate. */}
        <section className="bg-white border-b border-line">
          <dl className="max-w-4xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-y-5 sm:gap-y-0 sm:divide-x sm:divide-line text-center">
            {facts.map(([label, detail]) => (
              <div key={label} className="sm:px-5">
                <dt className="font-body text-[13px] font-bold tracking-wide text-ink">{label}</dt>
                <dd className="font-body text-[13px] text-slate mt-1">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Gallery />

        <Services onBook={openBooking} />

        <About />
        <Reviews />
        <Clients />
        <FAQ />
        <Contact onOpenChat={() => setIsChatOpen(true)} onOpenBooking={openBooking} />

        {/* Floating chat button */}
        {!isChatOpen && (
          <button
            onClick={() => setIsChatOpen(true)}
            className="fixed right-5 bottom-[calc(env(safe-area-inset-bottom)+1.25rem)] bg-brand hover:bg-brand-dark text-white font-body font-semibold text-sm p-4 sm:py-3 sm:px-5 rounded-full shadow-lift flex items-center gap-2.5 z-40 transition-colors"
          >
            <span className="relative flex">
              <MessageIcon className="w-5 h-5" />
              {hasConversation && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full ring-2 ring-brand" />
              )}
            </span>
            <span className="hidden sm:inline">
              {hasConversation ? 'Continue chat' : 'Chat with Sky'}
            </span>
          </button>
        )}
      </main>

      {/* Footer. Shares the closing band's ground so the page ends on one dark
          block instead of a white strip that repeated the band's own contents —
          the old version carried the name, the service areas and the phone, all
          three of which sit directly above it. What is left is the one thing
          the page did not already say: the copyright. */}
      <footer className="bg-shade">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 border-t border-white/10 flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <PaletteIcon className="w-5 h-5 text-brand-light" />
            <span className="font-body text-xs font-extrabold uppercase tracking-[0.14em] text-white">
              Face Painting <span className="text-brand-light">CA</span>
            </span>
          </a>
          <p className="font-body text-xs text-white/40">
            © {new Date().getFullYear()} Face Painting California
          </p>
        </div>
      </footer>

      {isChatOpen && <ChatWidget onClose={() => setIsChatOpen(false)} />}
    </div>
  );
}
