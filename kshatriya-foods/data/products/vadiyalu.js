"use strict";

const { image, variant, product } = require("../helpers");

const vadiyalu = [
  product({
    id: "minapa-vadiyalu",
    slug: "minapa-vadiyalu",
    name: "Minapa Vadiyalu — Small",
    telugu: "మినప వడియాలు",
    category: "vadiyalu",
    type: "Black gram vadiyalu",
    badge: "Sun-dried",
    shortDescription:
      "Sun-dried black gram vadiyalu — crisp, savoury and ready for hot oil.",
    description:
      "Black gram is soaked, ground and piped into small rounds on clean cotton sheets. They dry on the terrace for two days, then are packed fresh.\n\nFry them in hot oil for a few seconds and they puff into crisp, savoury bites. Serve with rice, sambar or a bowl of rasam.",
    ingredients: ["Black gram", "Salt", "Asafoetida"],
    image: image("minapa-vadiyalu"),
    rating: 4.8,
    reviews: 390,
    variants: [variant("100g", 110, 130), variant("250g", 275, 319)],
  }),
  product({
    id: "minapa-vadiyalu-medium",
    slug: "minapa-vadiyalu-medium",
    name: "Minapa Vadiyalu — Medium",
    telugu: "మినప వడియాలు",
    category: "vadiyalu",
    type: "Black gram vadiyalu",
    badge: "Terrace dried",
    shortDescription:
      "The medium-cut classic, sun-dried on the terrace and packed fresh.",
    description:
      "The same black gram batter as our small vadiyalu, piped into medium rounds and dried slowly in the sun. They are a little thicker, with a more substantial crunch.\n\nFry them for a few seconds, drain on paper and serve with any meal. They are especially good with curd rice.",
    ingredients: ["Black gram", "Salt", "Asafoetida"],
    image: image("minapa-vadiyalu-medium"),
    rating: 4.7,
    reviews: 280,
    variants: [variant("100g", 100, 125), variant("250g", 250, 299)],
  }),
  product({
    id: "saggubiyyam-vadiyalu",
    slug: "saggubiyyam-vadiyalu",
    name: "Saggubiyyam Vadiyalu",
    telugu: "సగ్గుబియ్యం వడియాలు",
    category: "vadiyalu",
    type: "Sago vadiyalu",
    badge: "Light & crackly",
    shortDescription:
      "Sago and green chilli vadiyalu — light, crackly and perfect with rice.",
    description:
      "Sago is soaked, mixed with green chilli and salt, and dried into small, translucent rounds. They puff up quickly in hot oil and stay light and crackly.\n\nThey are the crunch we add to a simple rice-and-pappu meal, or a bowl of upma.",
    ingredients: ["Sago", "Green chilli", "Salt", "Asafoetida"],
    image: image("saggubiyyam-vadiyalu"),
    rating: 4.8,
    reviews: 260,
    variants: [variant("100g", 110, 130), variant("250g", 275, 319)],
  }),
  product({
    id: "rice-vadiyalu",
    slug: "rice-vadiyalu",
    name: "Rice Vadiyalu",
    telugu: "బియ్యం వడియాలు",
    category: "vadiyalu",
    type: "Rice vadiyalu",
    badge: "Weekend fry-up",
    shortDescription:
      "Rice and sesame vadiyalu, thin and golden, made for a weekend fry-up.",
    description:
      "Rice is soaked and ground with sesame and salt, then spread into thin rounds and dried in the sun. They fry into golden, delicate crisps.\n\nServe them with a simple dal, rasam or a plate of curd rice. The sesame adds a warm, nutty finish.",
    ingredients: ["Rice", "Sesame", "Salt", "Asafoetida"],
    image: image("rice-vadiyalu"),
    rating: 4.7,
    reviews: 310,
    variants: [variant("100g", 100, 120), variant("250g", 250, 299)],
  }),
];

module.exports = { vadiyalu };
