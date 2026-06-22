import type { CampsiteConfig } from "../types";

const IMG = "/campsites/alpencamping-kloesterle";

const alpencampingKloesterle: CampsiteConfig = {
  name: "Alpencamping Klösterle",
  shortName: "Alpencamping",
  slug: "alpencamping-kloesterle",
  ort: "Klösterle am Arlberg",
  region: "Vorarlberg",
  brandKind: "Camping am Arlberg",
  regionLong: "Klostertal · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Dein Bergurlaub am Arlberg, auf 1107 Metern",
  claimEmphasis: "am Arlberg",
  emailDetail: "eure Lage auf 1107 Metern mitten im Klostertal",
  intro:
    "Auf 1107 Metern liegt unser Platz am Ortsrand von Klösterle, umgeben von Almwiesen und den Bergen des Klostertals — ein ruhiger Ausgangspunkt für Wandern, Skifahren und echte Erholung am Arlberg.",

  logo: { src: `${IMG}/logo-3c01810824.png`, alt: "Alpencamping Klösterle Logo" },

  statement: {
    text: "Morgens Almwiesen, ringsum die Berge des Klostertals — und der Arlberg beginnt gleich am Platz.",
    emphasis: "Berge des Klostertals",
  },

  pillars: [
    {
      title: "Mitten im Klostertal",
      text: "Auf 1107 Metern, umgeben von Almwiesen und herrlichen Bergen — Höhenluft direkt vor dem Vorzelt.",
      image: { src: `${IMG}/gallery-42c419806e.webp`, alt: "Blick ins sonnige Klostertal bei Klösterle am Arlberg" },
    },
    {
      title: "Familiär geführt",
      text: "Familie Breiss führt den Platz persönlich — gepflegt, ruhig und mit moderner Sanitäranlage.",
      image: { src: `${IMG}/gallery-cebaae8fdd.webp`, alt: "Gepflegter Campingplatz am Alpencamping Klösterle mit Blick auf das Hauptgebäude" },
    },
    {
      title: "Sommer wie Winter",
      text: "Im Winter Skibus zu Arlberg und Sonnenkopf, im Sommer starten die Wanderwege direkt am Platz.",
      image: { src: `${IMG}/gallery-439db89647.webp`, alt: "Sommerblick auf Stellplätze am Alpencamping Klösterle mit Bergkulisse" },
    },
  ],

  usps: [
    "1107 m Höhenlage",
    "60 Stellplätze",
    "Moderne Sanitäranlage",
    "Skibus zu beiden Gebieten",
    "Strom, Wasser & Kabel-TV",
    "Ganzjährig geöffnet",
  ],

  trust: {
    heading: "Höhenluft, Bergblick und kurze Wege zum Lift",
    headingEmphasis: "Bergblick",
    intro:
      "In Familienhand geführt: ein gepflegter Platz mit moderner Sanitäranlage, Aufenthaltsraum und Skibus-Anschluss — ruhig am Ortsrand gelegen und doch nah an Arlberg und Sonnenkopf.",
  },

  awards: [],

  hero: {
    aerial: {
      src: `${IMG}/gallery-225181f2ad.webp`,
      alt: "Alpencamping Klösterle: Wohnwagen vor Almwiesen und Bergen im Klostertal",
    },
  },

  breather: {
    image: { src: `${IMG}/gallery-ce6cf9cbc6.webp`, alt: "Sonnige Sitzbank auf einer Almwiese bei Klösterle" },
    line: "Hier kannst du Kraft und Lebensfreude tanken.",
  },

  camping: {
    heading: "Der Platz auf 1107 Metern",
    intro:
      "60 Stellplätze, eine ebene Terrasse für Reisemobile und Komfortplätze mit Ver- und Entsorgung — dazu moderne Sanitäranlagen und ein gemütlicher Aufenthaltsraum.",
    features: [
      {
        title: "Ebene Stellplätze",
        text: "60 Stellplätze und eine ebene Terrasse für Reisemobile — viele mit Strom, Wasser und Kabel-TV.",
        image: { src: `${IMG}/gallery-6fc5eb8279.webp`, alt: "Wohnwagen-Stellplätze mit Bergkulisse am Alpencamping Klösterle" },
      },
      {
        title: "Gemütlicher Aufenthaltsraum",
        text: "Ein warmer Aufenthaltsraum mit Holzstube lädt zum Verweilen ein — gerade an kühlen Bergabenden.",
        image: { src: `${IMG}/gallery-a90bb0a254.webp`, alt: "Holzvertäfelter Aufenthaltsraum am Alpencamping Klösterle" },
      },
      {
        title: "Ruhige Tallage",
        text: "Am Ortsrand von Klösterle in einer Talmulde gelegen — kein Durchzugsverkehr, nur Bergkulisse.",
        image: { src: `${IMG}/gallery-9f54519559.webp`, alt: "Hauptgebäude des Alpencamping Klösterle am ruhigen Ortsrand von Klösterle" },
      },
      {
        title: "Wintercamping am Arlberg",
        text: "Auch im Winter geöffnet: Skibushaltestelle in beide Skigebiete, dazu Schneeräumung, Skiabstellplatz und Schuhtrockner.",
        image: { src: `${IMG}/gallery-8ef47c4e06.webp`, alt: "Verschneiter Campingplatz im Winter in Klösterle" },
      },
    ],
  },

  anreise: {
    heading: "Anfahrt ins Klostertal",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Über Bludenz auf die S16 Arlberg-Schnellstraße bis Ausfahrt Klösterle/Langen, dann weiter ins Dorf.",
      },
      {
        title: "Mit Bahn & Bus",
        text: "Bahnhof Langen am Arlberg, von dort wenige Minuten — Bus- und Skibushaltestelle liegen ganz in der Nähe.",
      },
    ],
  },

  galerie: {
    heading: "Service & Sanitär am Platz",
    headingEmphasis: "Sanitär",
    intro:
      "Moderne Sanitäranlage mit Baby-Dusche und Wickelraum, Koch- und Waschmöglichkeiten und ein gemütlicher Aufenthaltsraum — ein paar Eindrücke vom Service.",
    tag: "Infrastruktur",
    images: [
      { src: `${IMG}/gallery-06f32d0829.webp`, alt: "Moderne Sanitäranlage mit Granit-Waschtischen" },
      { src: `${IMG}/gallery-daba75c795.webp`, alt: "Geräumiger Duschbereich der Sanitäranlage" },
      { src: `${IMG}/gallery-239b7c87cf.webp`, alt: "Koch- und Waschraum mit Waschmaschinen" },
      { src: `${IMG}/gallery-2a293741fc.webp`, alt: "Heller Eingangsbereich des Sanitärgebäudes" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz auf 1107 Metern",
    headingEmphasis: "auf 1107 Metern",
    intro: "Sag uns Zeitraum und Personenzahl — Familie Breiss meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "Sommer 2025 · pro Nacht für 2 Personen · Kat. A inkl. Strom € 44, Kat. B ohne Strom ab € 39,50 (Hauptsaison ab 5 Nächten günstiger) · zzgl. Ortstaxe € 3,20 p. P. ab 14 J.",
    highlight: { title: "Skibus in der Nähe", text: "Skibushaltestelle in beide Skigebiete — Arlberg und Sonnenkopf." },
    categories: [
      { id: "stellplatz-a", label: "Stellplatz inkl. Strom (Kat. A)", perNight: 44 },
      { id: "stellplatz-b", label: "Stellplatz ohne Strom (Kat. B)", perNight: 39.50 },
    ],
  },

  kontakt: {
    tel: "+43 5582 269",
    telHref: "tel:+435582269",
    mail: "info@alpencamping-kloesterle.at",
    adresse: "Klösterle 41c · 6754 Klösterle am Arlberg · Vorarlberg",
    coords: { lat: 47.131224, lng: 10.097184 },
  },

  languages: ["DE"],

  nav: [
    {
      label: "Der Platz",
      href: "#camping",
      children: [
        { label: "Stellplätze", href: "#camping" },
        { label: "Aufenthaltsraum", href: "#camping" },
      ],
    },
    { label: "Service", href: "#galerie" },
    {
      label: "Preise & Anreise",
      href: "#booking",
      children: [
        { label: "Preise", href: "#booking" },
        { label: "Anreise", href: "#anreise" },
      ],
    },
  ],
};

export default alpencampingKloesterle;
