// Central place for business details that change per-launch.
// Everything marked TODO_REPLACE must be updated with real values before going live.

export const site = {
  name: "Bike Shack Sintra",
  domain: "https://bikeshacksintra.com",
  tagline: "From the forest to land’s end.",
};

export const film = {
  title: "Ride Your Dreams",
  vimeoId: "1245420467",
  youtubeId: "cGpz6keE9oA",
  youtubeChannel: "https://www.youtube.com/@ridebikeshack",
  credits: "Film by James & Nicole",
};

export const retreat = {
  nights: 6,
  price: "€2,390",
  maxRiders: 7,
  dinners: 4,
  // 2027 weeks: arrive Sunday, leave Saturday. `id` is used in links (/?interest=Sintra%20Retreat&week=…#book).
  dates2027: [
    { id: "2027-04-18", short: "18–24 Apr", label: "Sun 18 – Sat 24 April", note: "Together with Eric from Ride Alpine Trails" },
    { id: "2027-04-25", short: "25 Apr–1 May", label: "Sun 25 April – Sat 1 May", note: "Together with Eric from Ride Alpine Trails" },
    { id: "2027-05-23", short: "23–29 May", label: "Sun 23 – Sat 29 May" },
    { id: "2027-06-06", short: "6–12 Jun", label: "Sun 6 – Sat 12 June" },
    { id: "2027-10-03", short: "3–9 Oct", label: "Sun 3 – Sat 9 October" },
    { id: "2027-10-17", short: "17–23 Oct", label: "Sun 17 – Sat 23 October" },
  ],
};

// Ride with us: the three ways to ride in Sintra.
// Change prices here; the /ride page reads from this.
export const rideOffers = {
  // Private guiding is priced per group (1–2 riders), not per rider.
  trailDay: { price: "€320", unit: "for 1–2 riders", extraRider: "€80" },
  privateWeek: {
    price: "€2,000",
    unit: "5 riding days · 1–2 riders",
    days: "5–7 riding days",
    tiers: [
      ["5 riding days", "€2,000"],
      ["6 riding days", "€2,350"],
      ["7 riding days", "€2,650"],
    ],
  },
};

export const brands = [
  "Bike Shack Sintra",
  "Bike Shack Alps",
  "Bike Shack Portugal",
  "Bike Shack Women",
  "Shack Stays",
];

export const contact = {
  whatsappNumber: "491753887321",
  email: "hello@bikeshacksintra.com",
};

export const whatsappLink = `https://wa.me/${contact.whatsappNumber}`;

export const booking = {
  // TODO_REPLACE: Formspree form endpoint, e.g. "https://formspree.io/f/xxxxabcd"
  // Create a free form at https://formspree.io (50 submissions/month on the free tier)
  // and paste the endpoint URL it gives you here.
  formEndpoint: "https://formspree.io/f/xwloekvz",



};

// Partners shown on the homepage. Add `url` once confirmed; without it the name shows unlinked.
export const partners = [
  { name: "Ride Alpine Trails", role: "Guided enduro trips in the Alps", url: "https://www.ridealpinetrails.com" },
  { name: "808 Project", role: "Gravel trips through Portugal", url: "https://www.808project.de" },
  { name: "Flow Bike Shop Sintra", role: "Bike shop & rentals in Sintra", url: null },
  { name: "Fahrwerk Sonthofen", role: "Bike shop in the Allgäu", url: "https://www.fahrwerk-bikeservice.com" },
];

// Guest voices. Only real quotes, used with the guest's permission.
// Example shape: { quote: "…", name: "Meik", trip: "Dolomites to Trieste, 2026" }
export const testimonials = [
  {
    quote: "We’ve rarely felt as well looked after as with Marcel. Everything perfectly organised. Most importantly, he knows what he’s doing, and a tour with him is always an experience.",
    name: "Thomas",
    trip: "Three Peaks to Trieste, 2026",
    translated: true,
  },
  {
    quote: "A fantastic experience with Bike Shack Portugal. The rides are perfectly organized, the routes are beautiful and everything runs smoothly and without stress. You can tell that real passion and local knowledge go into what they do.",
    name: "Alexandra",
    trip: "Bike Shack Portugal, 2026",
  },
  {
    quote: "I’ve spent several days on the bike with Marcel and didn’t regret a single one.",
    name: "Michi",
    trip: "Google review",
    translated: true,
  },
];
