"use strict";

const chapters = [
  {
    id: "cover",
    kicker: "The pantry",
    title: "The Recipe Book",
    telugu: "వంట పుస్తకం",
    image: "/assets/hero/pickle-jar.webp",
    blurb:
      "Forty years of Godavari recipes, gathered in one book. Turn the pages, or jump to a chapter below.",
    note: "Open the book · Scroll to turn",
    cover: true,
  },
  {
    id: "mango-veg",
    kicker: "Chapter 01",
    title: "Mango & Veg",
    telugu: "ఆవకాయ",
    image: "/assets/categories/veg-pickles.webp",
    blurb:
      "Mango, gongura, amla, tomato and leafy pickles — the everyday jars of an Andhra table.",
    quote: "The pickle jar is the first thing we put on the table and the last thing we clear.",
    slugs: [
      "andra-avakaya",
      "bellam-avakaya",
      "usiri-kaya",
      "tomato",
      "pachi-mirchi",
      "mixed-veg",
      "karivepaku",
      "kothimeera",
      "red-chilly",
      "allam-ginger",
    ],
  },
  {
    id: "from-the-fire",
    kicker: "Chapter 02",
    title: "From the Fire",
    telugu: "మాంసాహారం",
    image: "/assets/products/chicken-boneless.webp",
    blurb:
      "Chicken, mutton, prawns, fish and koramenu, slow-cooked until the oil turns deep and the spice settles.",
    quote: "Firewood, patience and a dry spoon. That is the whole secret.",
    slugs: [
      "chicken-boneless",
      "chicken-pickle",
      "mutton",
      "prawns-pickle",
      "fish-pickle",
      "koramenu",
    ],
  },
  {
    id: "podi-masala",
    kicker: "Chapter 03",
    title: "Podi & Masala",
    telugu: "పొడులు",
    image: "/assets/categories/podis.webp",
    blurb:
      "Stone-ground podis, roasted masalas and the quiet powders that hold everyday Andhra cooking together.",
    quote: "A spoon of podi, a spoon of ghee, hot rice. Dinner is done.",
    slugs: [
      "karivepaku-podi",
      "kandhi-podi",
      "nuvvula-karam",
      "kothimeera-karam",
      "avisaginjala-podi",
      "sambar-podi",
      "biryani-masala",
      "chicken-masala",
      "dhaniya-powder",
    ],
  },
  {
    id: "sweets",
    kicker: "Chapter 04",
    title: "The Sweet Table",
    telugu: "మిఠాయిలు",
    image: "/assets/categories/sweets.webp",
    blurb:
      "Laddus, palakova and paper-thin putharekulu, made in small batches for festivals and ordinary Tuesdays.",
    quote: "Sweet things should be made slowly. There is no other way.",
    slugs: [
      "ravva-laddu",
      "sunni-laddu",
      "nuvvula-laddu",
      "palakova-billa",
      "dry-fruit-putharekulu",
      "bellam-putharekulu",
    ],
  },
  {
    id: "vadiyalu",
    kicker: "Chapter 05",
    title: "Sun & Crunch",
    telugu: "వడియాలు",
    image: "/assets/categories/vadiyalu.webp",
    blurb:
      "Terrace-dried vadiyalu, packed fresh. A few seconds in hot oil and the whole table wakes up.",
    quote: "The sound of vadiyalu frying is the sound of the weekend.",
    slugs: [
      "minapa-vadiyalu",
      "minapa-vadiyalu-medium",
      "saggubiyyam-vadiyalu",
      "rice-vadiyalu",
    ],
  },
  {
    id: "gift-boxes",
    kicker: "Chapter 06",
    title: "Boxed & Ready",
    telugu: "బహుమతులు",
    image: "/assets/hero/pickle-jar.webp",
    blurb:
      "Curated boxes for festivals, housewarmings, weddings and the people who say they miss home.",
    quote: "The best gift is the one that tastes like someone's childhood.",
    slugs: [
      "godavari-family-box",
      "podi-pantry-box",
      "sweet-celebration-box",
      "vadiyalu-crunch-box",
    ],
  },
];

module.exports = { chapters };
