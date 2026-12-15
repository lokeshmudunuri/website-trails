"use strict";

const categoryImage = (name) => `/assets/categories/${name}.webp`;

const categories = [
  {
    id: "veg-pickles",
    name: "Veg Pickles",
    telugu: "అవకాయ",
    kicker: "The everyday heroes",
    description: "Mango, gongura, amla, tomato and leafy pickles made the Godavari way.",
    image: categoryImage("veg-pickles"),
    featured: true,
  },
  {
    id: "non-veg-pickles",
    name: "Non Veg Pickles",
    telugu: "మాంసాహారం",
    kicker: "Slow-cooked, deeply spiced",
    description: "Chicken, mutton, prawn, fish and koramenu pickles with a firewood soul.",
    image: categoryImage("non-veg-pickles"),
    featured: true,
  },
  {
    id: "podis",
    name: "Podi's",
    telugu: "పొడులు",
    kicker: "Ground for hot rice",
    description: "Stone-ground podis for idli, dosa, ghee rice and everything in between.",
    image: categoryImage("podis"),
    featured: true,
  },
  {
    id: "masalas",
    name: "Masalas",
    telugu: "మసాలాలు",
    kicker: "The family blends",
    description: "Home-ground masalas that carry the aroma of a Bhimavaram kitchen.",
    image: categoryImage("masalas"),
    featured: true,
  },
  {
    id: "sweets",
    name: "Traditional Sweets",
    telugu: "మిఠాయిలు",
    kicker: "Made for celebrations",
    description: "Laddus, palakova and paper-thin putharekulu made in small, patient batches.",
    image: categoryImage("sweets"),
    featured: true,
  },
  {
    id: "vadiyalu",
    name: "Vadiyalu",
    telugu: "వడియాలు",
    kicker: "Sun-dried crunch",
    description: "Terrace-dried vadiyalu that turn golden the moment they hit hot oil.",
    image: categoryImage("vadiyalu"),
    featured: true,
  },
  {
    id: "gift-boxes",
    name: "Gift Boxes",
    telugu: "బహుమతులు",
    kicker: "A taste of home, wrapped",
    description: "Curated boxes for festivals, housewarmings, weddings and corporate gifting.",
    image: categoryImage("veg-pickles"),
    featured: false,
  },
];

module.exports = { categories };
