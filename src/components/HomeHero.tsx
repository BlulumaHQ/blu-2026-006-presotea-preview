import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import drinksPhoto from "@/assets/presotea-milk-tea-matcha-fruit-tea.webp";
import cupPhoto from "@/assets/presotea-classic-milk-tea-in-store.webp";
import counterImg from "@/assets/presotea-franchise.jpg";
import storeImg from "@/assets/presotea-store.jpg";

// H03 Kinetic Statement. Header is solid and fixed (72px mobile / 80px desktop), so the hero sits below it.
// Phone max(440, min(560, 100svh-72-120)) · tablet portrait min(70svh, 640) · laptop/desktop min(80svh, 750, 100svh-80-64), never below 460.
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-192px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-144px)))]";

const GOLD = "#D9B755";

function Statement({ eyebrow, big, line, body, main = false, primary, secondary }: {
  eyebrow: string; big: ReactNode; line: ReactNode; body: string; main?: boolean;
  primary: { label: string; to: string }; secondary?: { label: string; to: string };
}) {
  const H = main ? "h1" : "h2";
  return (
    <div className="container mx-auto flex h-full flex-col justify-center gap-4 pb-14 pt-4 md:gap-5 [@media(max-height:760px)]:gap-3">
      <p data-hero-in className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-white/75 md:text-sm">{eyebrow}</p>
      <H data-hero-title className="font-display text-[clamp(48px,min(11.5vw,19svh),168px)] font-bold leading-[0.92] tracking-[-0.02em] text-white">
        {big}
      </H>
      <p data-hero-in className="font-display text-[clamp(24px,3.2vw,44px)] italic leading-tight" style={{ color: GOLD }}>{line}</p>
      <p data-hero-in className="max-w-[520px] font-body text-base leading-relaxed text-white/85 md:text-lg [@media(max-height:700px)]:hidden">{body}</p>
      <div data-hero-in className="mt-1 flex flex-wrap gap-3">
        <Link to={primary.to} className="btn-primary-custom">{primary.label} <ArrowRight size={16} /></Link>
        {secondary && (
          <Link to={secondary.to} className="btn-outline-custom !border-white/60 !text-white hover:!bg-white/10">
            {secondary.label} <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </div>
  );
}

const SLIDES: HeroSlide[] = [
  {
    kind: "designed", canvas: "none", reveal: "fade", textFx: "chars",
    content: (
      <div className="relative h-full">
        {/* designed backdrop: oversized brand mark */}
        <span aria-hidden className="pointer-events-none absolute -right-[4vw] bottom-[-6%] select-none font-display text-[clamp(160px,30vw,460px)] font-bold leading-none text-white/[0.06]">
          鮮茶道
        </span>
        <Statement
          main
          eyebrow="Presotea 鮮茶道 · Since 2006"
          big={<>Fresh Tea,<br />Fresh Made.</>}
          line="Brewed to order, every single cup."
          body="Taste the natural flavour of tea extracted to order with our espresso-type Teapresso machines."
          primary={{ label: "View our menu", to: "/menu" }}
          secondary={{ label: "Find a store", to: "/locations" }}
        />
      </div>
    ),
  },
  {
    kind: "photo", src: drinksPhoto, alt: "Matcha milk tea, classic milk tea and fruit tea on a tea shop counter", reveal: "shutters", textFx: "lines",
    content: (
      <Statement
        eyebrow="01 · The menu"
        big={<>Real leaves.</>}
        line="Never powder, never a pot left sitting."
        body="Milk tea, fresh milk lattes, fruit teas and Cloud slushies, all made from real tea brewed the moment you order."
        primary={{ label: "See the drinks", to: "/menu" }}
        secondary={{ label: "Order on the app", to: "/app" }}
      />
    ),
  },
  {
    kind: "photo", src: cupPhoto, alt: "Classic milk tea with pearls held up in a Presotea store", reveal: "zoom", textFx: "chars",
    content: (
      <Statement
        eyebrow="02 · Your cup"
        big={<>Brewed to order.</>}
        line="Classic milk tea, the way Taiwan drinks it."
        body="Black tea pressure-brewed the moment you order, with milk and chewy tapioca pearls."
        primary={{ label: "See the drinks", to: "/menu" }}
      />
    ),
  },
  {
    kind: "photo", src: counterImg, alt: "Presotea team at the Teapresso brewing counter", reveal: "circle", textFx: "words",
    content: (
      <Statement
        eyebrow="03 · The method"
        big={<>Teapresso.</>}
        line="Pressure-brewed like espresso."
        body="Patented machine extraction replaces the big kettle, from a five-generation Taiwan tea family."
        primary={{ label: "Our story", to: "/about" }}
      />
    ),
  },
  {
    kind: "photo", src: storeImg, alt: "Presotea store counter and seating", reveal: "diagonal", textFx: "blur",
    content: (
      <Statement
        eyebrow="04 · Visit or franchise"
        big={<>250+ stores.</>}
        line="One is closer than you think."
        body="Find your nearest Presotea, or bring fresh-brewed tea to your own neighbourhood as a franchise partner."
        primary={{ label: "Store locations", to: "/locations" }}
        secondary={{ label: "Franchise", to: "/franchise" }}
      />
    ),
  },
];

const HomeHero = () => (
  <div className="bg-background pt-[72px] md:pt-20">
    <HeroStage
      slides={SLIDES}
      className={HERO_H}
      overlay="linear-gradient(90deg, rgba(20,30,24,.84) 0%, rgba(20,30,24,.6) 55%, rgba(20,30,24,.3) 100%)"
      designedBg="radial-gradient(120% 100% at 85% 30%, #5f9a32 0%, #3f6b20 45%, #243a16 100%)"
      accent={GOLD}
    />
  </div>
);

export default HomeHero;
