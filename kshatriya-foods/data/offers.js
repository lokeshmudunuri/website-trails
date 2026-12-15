"use strict";

const offers = [
  {
    id: "welcome-jar",
    kicker: "First order",
    title: "The welcome jar",
    accent: "10% off",
    text: "Start with any jar, podi or sweet. Use WELCOME10 at checkout and we will take 10% off your first order.",
    code: "WELCOME10",
    cta: "Shop the pantry",
    action: "shop",
    image: "/assets/products/andra-avakaya.webp",
    theme: "crimson",
    note: "Max ₹200 off · orders above ₹599",
  },
  {
    id: "free-shipping",
    kicker: "Pan-India shipping",
    title: "A little further for free",
    accent: "Free shipping",
    text: "Orders above ₹1,250 ship free, anywhere in India. Below that, use FREESHIP and we will cover the courier.",
    code: "FREESHIP",
    cta: "Fill your box",
    action: "box",
    image: "/assets/categories/podis.webp",
    theme: "gold",
    note: "Min. order ₹499 · one use per order",
  },
  {
    id: "festive-boxes",
    kicker: "Festive gifting",
    title: "The celebration box",
    accent: "15% off",
    text: "Our gift boxes, made for weddings, housewarmings and festivals. Use FESTIVE15 on any box over ₹999.",
    code: "FESTIVE15",
    cta: "See gift boxes",
    action: "boxes",
    image: "/assets/hero/pickle-jar.webp",
    theme: "cream",
    note: "Gift boxes only · max ₹400 off",
  },
  {
    id: "bhimavaram-express",
    kicker: "Bhimavaram only",
    title: "From our kitchen, in minutes",
    accent: "15-min delivery",
    text: "Hot rice bowls, biryanis, curries and fresh jars delivered across Bhimavaram. Order before 8:30 PM.",
    code: "LOCAL",
    cta: "Call the kitchen",
    action: "call",
    image: "/assets/story/grinder.webp",
    theme: "dark",
    note: "Bhimavaram · 534201–534204",
  },
];

const nights = [
  {
    id: "mango-monday",
    day: "MONDAY",
    title: "Mango Mondays",
    meta: "Avakaya · ghee rice · papad",
    description:
      "The week starts with Avakaya, hot rice and a spoon of ghee. A quiet ritual that makes Monday feel almost kind.",
    image: "/assets/products/andra-avakaya.webp",
    product: "andra-avakaya",
  },
  {
    id: "gongura-wednesday",
    day: "WEDNESDAY",
    title: "Gongura Evenings",
    meta: "Gongura · hot rice · rasam",
    description:
      "Midweek calls for something sharp. Gongura, rice, rasam and a crisp papad — the Godavari reset button.",
    image: "/assets/products/gongura.webp",
    product: "gongura",
  },
  {
    id: "podi-morning",
    day: "EVERY MORNING",
    title: "Podi Mornings",
    meta: "Idli · dosa · ghee podi",
    description:
      "Stone-ground podi, a spoon of ghee and whatever is hot off the tawa. Breakfast, handled.",
    image: "/assets/categories/podis.webp",
    product: "karivepaku-podi",
  },
  {
    id: "sweet-sunday",
    day: "SUNDAY",
    title: "Sweet Sundays",
    meta: "Laddus · putharekulu · filter coffee",
    description:
      "A box of sweets on the table, coffee in small steel tumblers, and no reason to hurry.",
    image: "/assets/categories/sweets.webp",
    product: "sweet-celebration-box",
  },
  {
    id: "vadiyalu-evening",
    day: "FRIDAY",
    title: "Vadiyalu Evenings",
    meta: "Fry · drain · repeat",
    description:
      "The sound of vadiyalu hitting hot oil is the official start of the weekend in a Godavari home.",
    image: "/assets/categories/vadiyalu.webp",
    product: "vadiyalu-crunch-box",
  },
  {
    id: "festive-table",
    day: "FESTIVAL",
    title: "The Festive Table",
    meta: "Boxes · ribbons · handwritten notes",
    description:
      "When the whole family gathers, the jars come out first. Our gift boxes are built for exactly that table.",
    image: "/assets/hero/pickle-jar.webp",
    product: "godavari-family-box",
  },
];

const coupons = [
  {
    code: "WELCOME10",
    label: "10% off your first order",
    type: "percent",
    value: 10,
    maxDiscount: 200,
    minSubtotal: 599,
    giftOnly: false,
    note: "Max ₹200 off. Valid on orders above ₹599.",
  },
  {
    code: "FREESHIP",
    label: "Free shipping",
    type: "shipping",
    value: 0,
    maxDiscount: 0,
    minSubtotal: 499,
    giftOnly: false,
    note: "Valid on orders above ₹499.",
  },
  {
    code: "FESTIVE15",
    label: "15% off gift boxes",
    type: "percent",
    value: 15,
    maxDiscount: 400,
    minSubtotal: 999,
    giftOnly: true,
    note: "Gift boxes only. Max ₹400 off. Min. order ₹999.",
  },
];

module.exports = { offers, nights, coupons };
