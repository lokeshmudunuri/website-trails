"use strict";

const { variant, product } = require("../helpers");

const boxes = [
  product({
    id: "godavari-family-box",
    slug: "godavari-family-box",
    name: "Godavari Family Box",
    telugu: "గోదావరి కుటుంబ పెట్టె",
    category: "gift-boxes",
    type: "Pickle gift box",
    badge: "Gift-ready",
    shortDescription:
      "Four signature jars — Avakaya, Gongura, Usiri and Tomato — in a gift-ready box.",
    description:
      "The box we send when someone says they miss home. Four of our most-loved jars, packed with a hand-written note and a card that explains each pickle.\n\nIncludes Avakaya (500g), Gongura (250g), Usiri Kaya (250g) and Tomato (250g). Choose a delivery date at checkout and we will pack it fresh.",
    ingredients: ["Avakaya", "Gongura", "Usiri Kaya", "Tomato pickle"],
    image: "/assets/hero/pickle-jar.webp",
    rating: 5.0,
    reviews: 220,
    featured: true,
    variants: [variant("4 jars", 999, 1240)],
  }),
  product({
    id: "podi-pantry-box",
    slug: "podi-pantry-box",
    name: "Podi Pantry Box",
    telugu: "పొడి పెట్టె",
    category: "gift-boxes",
    type: "Podi gift box",
    badge: "Everyday hero",
    shortDescription:
      "Karivepaku, Kandi, Nuvvula Karam and Sambar Podi — the everyday Andhra pantry.",
    description:
      "Four stone-ground podis in one box: Karivepaku, Kandi, Nuvvula Karam and Sambar Podi. Each comes in a 100g pouch, sealed fresh.\n\nIt is the most useful gift we make — for a new home, a busy friend, or anyone who wants their rice to taste like Andhra.",
    ingredients: ["Karivepaku podi", "Kandi podi", "Nuvvula karam", "Sambar podi"],
    image: "/assets/categories/podis.webp",
    rating: 4.9,
    reviews: 160,
    featured: true,
    variants: [variant("4 pouches", 399, 480)],
  }),
  product({
    id: "sweet-celebration-box",
    slug: "sweet-celebration-box",
    name: "Sweet Celebration Box",
    telugu: "మిఠాయి పెట్టె",
    category: "gift-boxes",
    type: "Sweet gift box",
    badge: "Celebration",
    shortDescription:
      "Ravva Laddu, Sunni Laddu, Nuvvula Laddu and Bellam Putharekulu for a sweet table.",
    description:
      "A box of four traditional sweets, made in small batches and packed the same week they are sent. Ravva Laddu, Sunni Laddu, Nuvvula Laddu and Bellam Putharekulu, each in its own compartment.\n\nIt is our festival box — for Diwali, Sankranti, a housewarming or a table that needs a sweet ending.",
    ingredients: ["Ravva laddu", "Sunni laddu", "Nuvvula laddu", "Bellam putharekulu"],
    image: "/assets/categories/sweets.webp",
    rating: 5.0,
    reviews: 190,
    featured: true,
    variants: [variant("4 sweets", 899, 1090)],
  }),
  product({
    id: "vadiyalu-crunch-box",
    slug: "vadiyalu-crunch-box",
    name: "Vadiyalu Crunch Box",
    telugu: "వడియాల పెట్టె",
    category: "gift-boxes",
    type: "Vadiyalu gift box",
    badge: "Crisp & golden",
    shortDescription:
      "Three sun-dried vadiyalu, packed for frying — the crunch on every Andhra table.",
    description:
      "Minapa, Saggubiyyam and Rice vadiyalu, sun-dried on our terrace and packed in a three-pack box. Each pack is 100g.\n\nFry them for a few seconds and serve with rice, sambar or rasam. A simple, practical gift from the Godavari kitchen.",
    ingredients: ["Minapa vadiyalu", "Saggubiyyam vadiyalu", "Rice vadiyalu"],
    image: "/assets/categories/vadiyalu.webp",
    rating: 4.8,
    reviews: 120,
    featured: true,
    variants: [variant("3 packs", 349, 420)],
  }),
];

module.exports = { boxes };
