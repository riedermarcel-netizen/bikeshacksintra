import Image from "next/image";
import Link from "next/link";
import Reveal from "../Reveal";
import Img from "../ui/Img";
import { Eyebrow, H2, Body, ButtonLink } from "../ui/Type";
import { film, retreat, rideOffers } from "@/lib/config";
import { stories } from "@/lib/journal";

export function ForestBand() {
  return (
    <div className="relative w-full h-[420px] md:h-[620px]">
      <Image
        src="/images/v2/forest-band.jpg"
        alt="Marcel with his bike in a backlit forest in the Serra de Sintra"
        fill
        sizes="100vw"
        className="object-cover"
      />
    </div>
  );
}

export function WhereWeRide() {
  return (
    <section id="where" className="bg-ink text-paper">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 py-24 md:py-28 grid gap-14 md:grid-cols-[1.1fr_1fr] items-center">
        <Reveal className="flex flex-col gap-6">
          <Eyebrow light>Where we ride</Eyebrow>
          <H2>Sintra, from the forest to the lighthouse</H2>
          <Body light>
            Up in the Serra it’s granite, moss and old eucalyptus, with a palace
            or a Moorish castle between the trees. Ride west and it turns into
            heath, wind and sea, until the trail stops at Cabo da Roca. Europe
            stops there too.
          </Body>
          <Body light>
            Most rides start in Colares, between the Serra and the coast, about 40
            minutes from Lisbon airport.
          </Body>
        </Reveal>
        <Img
          src="/images/v2/lighthouse-cliffs.jpg"
          alt="The Cabo da Roca lighthouse above the Atlantic cliffs and sea stacks near Sintra at golden hour"
          ratio="3 / 2"
        />
      </div>
    </section>
  );
}

export function RetreatTeaser() {
  const facts = [
    ["Duration", `${retreat.nights} nights`],
    ["Group", `Up to ${retreat.maxRiders} riders`],
    ["Included", "Stay, guiding, breakfast, 4 dinners, transfer"],
    ["Price", `${retreat.price} per rider`],
  ];
  return (
    <section id="retreats" className="bg-sand py-24 md:py-28">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 grid gap-14 md:grid-cols-[1fr_1.15fr] items-center">
        <Img
          src="/images/v2/retreat-cliffs.jpg"
          alt="Marcel with his bike looking out over the Atlantic and the sea stacks near Sintra at golden hour"
          ratio="4 / 3"
          position="left center"
        />
        <Reveal className="flex flex-col gap-6">
          <Eyebrow>The retreat</Eyebrow>
          <H2>Sintra Retreat</H2>
          <Body>
            Six nights in the Sintra-Cascais Natural Park, a small group, and me
            as your guide. I sort out the beds, breakfast, transfers and four
            dinners. You ride and eat. That’s about it.
          </Body>
          <dl className="grid grid-cols-2 gap-px bg-sand-line border border-sand-line">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-sand px-5 py-4 flex flex-col gap-1">
                <dt className="text-[12px] tracking-[0.14em] uppercase text-earth">{k}</dt>
                <dd className="text-[17px] font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-2">
            <span className="text-[12px] tracking-[0.14em] uppercase text-earth">
              2027 dates · Sunday to Saturday
            </span>
            <div className="flex flex-wrap gap-2.5">
              {retreat.dates2027.map((d) => (
                <a
                  key={d.id}
                  href={`/?interest=${encodeURIComponent("Sintra Retreat")}&week=${d.id}#book`}
                  className="border border-ink px-4 py-2.5 text-[15px] hover:bg-ink hover:text-paper transition-colors"
                >
                  {d.short}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <ButtonLink href="#book">Request a place</ButtonLink>
            <Link href="/retreat" className="font-semibold text-[15px] underline underline-offset-4">
              See the full retreat →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Film() {
  return (
    <section id="film" className="bg-ink text-paper py-24 md:py-28">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 flex flex-col gap-10">
        <div className="flex flex-wrap gap-6 md:gap-16 justify-between items-end">
          <div className="flex flex-col gap-4">
            <Eyebrow light>The film · 3 min</Eyebrow>
            <H2 className="md:text-[64px]">{film.title}</H2>
          </div>
          <Body light className="max-w-[480px]">
            A film by James and Nicole. From the forests of the Serra de Sintra
            to the cliffs at Cabo da Roca, on the same trails we ride on the
            retreat.
          </Body>
        </div>
        <div className="relative w-full bg-[#222]" style={{ aspectRatio: "16 / 9" }}>
          <iframe
            src={`https://player.vimeo.com/video/${film.vimeoId}?title=0&byline=0&portrait=0&dnt=1`}
            title={`${film.title} — mountain biking in Sintra`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 w-full h-full"
          />
        </div>
        <p className="flex flex-wrap gap-6 text-[14px] text-dim">
          <span>{film.credits}</span>
          <a href={`https://vimeo.com/${film.vimeoId}`} target="_blank" rel="noopener noreferrer" className="text-paper hover:underline">
            Watch on Vimeo →
          </a>
          <a href={`https://youtu.be/${film.youtubeId}`} target="_blank" rel="noopener noreferrer" className="text-paper hover:underline">
            Watch on YouTube →
          </a>
        </p>
      </div>
    </section>
  );
}

const offers = [
  {
    brand: "Bike Shack Sintra",
    title: "Trail Day",
    text: "One full day on the trails I’d show a friend. I pick the route for your level, you just ride.",
    fact: `${rideOffers.trailDay.price} ${rideOffers.trailDay.unit}`,
    img: "/images/v2/day-ride-wheelie.jpg",
    alt: "Marcel lifting the front wheel on a forest singletrack in Sintra",
    href: "/ride",
  },
  {
    brand: "Bike Shack Sintra",
    title: "Private Week",
    text: "Sintra on your own schedule. Five to seven days on the best trails of the Serra, just you and me.",
    fact: `From ${rideOffers.privateWeek.price}`,
    img: "/images/v2/coastal-trail.jpg",
    alt: "A rider on a sandy coastal trail near Sintra at golden hour",
    href: "/ride",
  },
  {
    brand: "Bike Shack Portugal",
    title: "Gravel Portugal",
    text: "Five to ten days across Portugal on gravel, organised with my friends at 808 Project. Quiet roads, long days, a lot of pastéis de nata.",
    fact: "5–10 days",
    img: "/images/v2/gravel-road.jpg",
    alt: "A rider on a long gravel road between green verges",
    href: "/ride",
  },
];

export function Offers() {
  return (
    <section id="ride" className="py-24 md:py-28">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <Eyebrow>Other ways to ride</Eyebrow>
          <H2>One day, one week, or the whole country</H2>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {offers.map((o) => (
            <Reveal key={o.title} className="flex flex-col gap-4 h-full">
              <a href={o.href} className="block">
                <Img src={o.img} alt={o.alt} ratio="4 / 5" position={o.position} sizes="(min-width: 768px) 33vw, 100vw" />
              </a>
              <span className="text-[12px] tracking-[0.14em] uppercase text-earth">{o.brand}</span>
              <h3 className="font-display font-semibold text-[28px] tracking-[0.04em] uppercase leading-none">{o.title}</h3>
              <p className="text-[16px] leading-[1.6] text-stone">{o.text}</p>
              <div className="mt-auto pt-4 border-t border-ink/15 flex items-center justify-between gap-4">
                <span className="text-[15px] font-medium">{o.fact}</span>
                <a href={o.href} className="text-[14px] font-semibold underline underline-offset-4 hover:opacity-70">Details & prices</a>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-[15px] text-stone">
          Riding days for your team or club, in Sintra or the Alps?{" "}
          <a href={`/?interest=${encodeURIComponent("Team event")}#book`} className="font-semibold text-ink underline underline-offset-4 hover:opacity-70">Ask me</a>.
        </p>
      </div>
    </section>
  );
}

export function JournalTeaser() {
  return (
    <section id="journal" className="pb-24 md:pb-28">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <Eyebrow>Journal</Eyebrow>
          <H2>When I’m not in Sintra</H2>
          <Body>I guide in the Alps with Ride Alpine Trails. Here’s what that looked like this year.</Body>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {stories.map((s) => (
            <Link key={s.slug} href={`/journal/${s.slug}`} className="group flex flex-col gap-3.5">
              <Img src={s.hero} alt={s.heroAlt} ratio="4 / 3" sizes="(min-width: 768px) 33vw, 100vw" />
              <span className="text-[12px] tracking-[0.14em] uppercase text-earth">{s.place} · {s.date}</span>
              <span className="font-display font-semibold text-[28px] leading-[1.05] uppercase group-hover:underline underline-offset-4">
                {s.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Host() {
  return (
    <section id="host" className="py-24 md:py-28">
      <div className="max-w-[1240px] mx-auto px-6 md:px-10 grid gap-14 md:grid-cols-[1.25fr_0.75fr] items-center">
        <div>
          <Img
            src="/images/v2/host.jpg"
            alt="Marcel today, smiling in the hills above Sintra at golden hour"
            ratio="3 / 2"
            position="60% center"
            sizes="(min-width: 768px) 60vw, 100vw"
          />
        </div>
        <Reveal className="flex flex-col gap-6">
          <Eyebrow>Your host</Eyebrow>
          <H2>Marcel</H2>
          <p className="font-display font-medium text-[30px] md:text-[36px] leading-[1.15]">
            Started at four. Never really stopped.
          </p>
          <Body>
            “Bike Shack” sounds like a team. Mostly it’s me, plus a few good
            friends who help out when the group gets bigger.
          </Body>
          <Link href="/about" className="font-semibold text-[15px]">Read Marcel’s story →</Link>
        </Reveal>
      </div>
    </section>
  );
}
