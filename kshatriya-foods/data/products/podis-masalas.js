"use strict";

const { image, variant, product } = require("../helpers");

const podisAndMasalas = [
  product({
    id: "karivepaku-podi",
    slug: "karivepaku-podi",
    name: "Karivepaku Podi",
    telugu: "కరివేపాకు పొడి",
    category: "podis",
    type: "Curry leaf podi",
    badge: "Stone-ground",
    shortDescription:
      "Roasted curry leaf, lentils and chilli — the podi for idli, dosa and hot rice.",
    description:
      "Curry leaves are dried in the shade, roasted with lentils and red chilli, then stone-ground to a coarse powder. The mix is nutty, herbal and just hot enough.\n\nMix it with ghee and hot rice, or keep it next to a plate of idli and dosa. It is the smell of an Andhra morning.",
    ingredients: ["Curry leaves", "Toor dal", "Chana dal", "Red chilli", "Salt"],
    image: image("karivepaku-podi"),
    rating: 4.9,
    reviews: 950,
    featured: true,
    variants: [
      variant("100g", 100, 125),
      variant("250g", 250, 299),
      variant("500g", 500, 599),
    ],
  }),
  product({
    id: "kandhi-podi",
    slug: "kandhi-podi",
    name: "Kandi Podi",
    telugu: "కంది పొడి",
    category: "podis",
    type: "Dal podi",
    badge: "The classic",
    shortDescription:
      "Toor dal, chana dal and red chilli, stone-ground to a coarse, nutty powder.",
    description:
      "This is the podi that sits in the centre of the table. Toor dal and chana dal are roasted until golden, then ground with red chilli and salt.\n\nServe it with hot rice, ghee and a piece of papad — or sprinkle it over idli and dosa for a nutty, savoury bite.",
    ingredients: ["Toor dal", "Chana dal", "Red chilli", "Salt"],
    image: image("kandhi-podi"),
    rating: 4.8,
    reviews: 840,
    variants: [
      variant("100g", 100, 129),
      variant("250g", 250, 299),
      variant("500g", 500, 599),
    ],
  }),
  product({
    id: "nuvvula-karam",
    slug: "nuvvula-karam",
    name: "Nuvvula Karam Podi",
    telugu: "నువ్వుల కారం",
    category: "podis",
    type: "Sesame podi",
    badge: "Nutty heat",
    shortDescription:
      "Sesame, red chilli and garlic — a deep, nutty heat for rice and ghee.",
    description:
      "White sesame is roasted slowly until it smells warm and nutty, then ground with red chilli, garlic and salt. The podi is rich, slightly sweet and full of heat.\n\nIt is excellent with hot rice and ghee, and surprisingly good on a simple tomato toast.",
    ingredients: ["Sesame seeds", "Red chilli", "Garlic", "Salt"],
    image: image("nuvvula-karam"),
    rating: 4.8,
    reviews: 620,
    variants: [
      variant("100g", 100, 129),
      variant("250g", 250, 299),
      variant("500g", 500, 599),
    ],
  }),
  product({
    id: "kothimeera-karam",
    slug: "kothimeera-karam",
    name: "Kothimeera Karam Podi",
    telugu: "కొత్తిమీర కారం",
    category: "podis",
    type: "Coriander podi",
    badge: "Bright green",
    shortDescription:
      "Coriander, curry leaf and chilli, ground fresh for a bright green heat.",
    description:
      "Fresh coriander and curry leaves are dried, then ground with chilli, garlic and lentils. The podi keeps a bright green colour and a clean, herby heat.\n\nMix it with ghee and rice, or use it as a dry rub for fried vegetables.",
    ingredients: ["Coriander", "Curry leaves", "Red chilli", "Garlic", "Salt"],
    image: image("kothimeera-karam"),
    rating: 4.7,
    reviews: 430,
    variants: [
      variant("100g", 100, 120),
      variant("250g", 250, 299),
      variant("500g", 500, 599),
    ],
  }),
  product({
    id: "avisaginjala-podi",
    slug: "avisaginjala-podi",
    name: "Avisaginjala Podi",
    telugu: "అవిసె పొడి",
    category: "podis",
    type: "Flaxseed podi",
    badge: "Everyday goodness",
    shortDescription:
      "Flaxseed, sesame and chilli — earthy, nutty and quietly addictive.",
    description:
      "Flaxseed and sesame are roasted and ground with red chilli and salt. The podi is earthy and nutty, with a slow heat that builds.\n\nStir it into hot rice with ghee, or sprinkle it over curd rice for a little extra crunch.",
    ingredients: ["Flaxseed", "Sesame", "Red chilli", "Salt"],
    image: image("avisaginjala"),
    rating: 4.8,
    reviews: 300,
    variants: [
      variant("100g", 100, 130),
      variant("250g", 250, 299),
      variant("500g", 500, 599),
    ],
  }),
  product({
    id: "sambar-podi",
    slug: "sambar-podi",
    name: "Spl Sambar Podi",
    telugu: "సాంబార్ పొడి",
    category: "podis",
    type: "Sambar masala",
    badge: "Family blend",
    shortDescription:
      "A balanced sambar masala with roasted coriander, chana dal and whole spices.",
    description:
      "Our sambar podi is a family blend of roasted coriander, chana dal, red chilli, fenugreek and curry leaves. It is warm rather than brutal, with a rounded, aromatic finish.\n\nUse it for sambar, vegetable curries or a quick rasam. Two spoons are usually enough.",
    ingredients: ["Coriander", "Chana dal", "Red chilli", "Fenugreek", "Curry leaves"],
    image: image("sambar-podi"),
    rating: 4.8,
    reviews: 710,
    featured: true,
    variants: [
      variant("250g", 160, 180),
      variant("500g", 320, 350),
      variant("1000g", 640, 699),
    ],
  }),
  product({
    id: "biryani-masala",
    slug: "biryani-masala",
    name: "Kshatriya Spl Biryani Masala",
    telugu: "బిర్యానీ మసాలా",
    category: "masalas",
    type: "Biryani masala",
    badge: "House blend",
    shortDescription:
      "A layered Bhimavaram biryani blend — warm, aromatic and slow to finish.",
    description:
      "Cardamom, cinnamon, cloves, star anise and stone-roasted coriander are ground into a dark, fragrant blend. The masala is warm and layered, not just hot.\n\nUse two spoons per kilo of rice for a biryani that smells like a wedding kitchen. Also excellent in pulao and vegetable rice.",
    ingredients: ["Coriander", "Cardamom", "Cinnamon", "Cloves", "Star anise"],
    image: image("biryani-masala"),
    rating: 4.9,
    reviews: 980,
    featured: true,
    variants: [
      variant("250g", 250, 300),
      variant("500g", 500, 599),
      variant("1000g", 1000, 1199),
    ],
  }),
  product({
    id: "chicken-masala",
    slug: "chicken-masala",
    name: "Kshatriya Foods Chicken Masala",
    telugu: "చికెన్ మసాలా",
    category: "masalas",
    type: "Chicken masala",
    badge: "Kitchen staple",
    shortDescription:
      "A dark, roasted masala for chicken curries, fry and pulusu.",
    description:
      "This is the masala our kitchen uses for chicken curry, fry and pulusu. Coriander, red chilli, black pepper and whole spices are roasted slowly and ground fine.\n\nIt gives a deep colour and a rounded heat without hiding the chicken. Use one spoon per half kilo, adjust to taste.",
    ingredients: ["Coriander", "Red chilli", "Black pepper", "Cloves", "Cumin"],
    image: image("chicken-masala"),
    rating: 4.8,
    reviews: 760,
    variants: [
      variant("250g", 250, 300),
      variant("500g", 500, 599),
      variant("1000g", 1000, 1199),
    ],
  }),
  product({
    id: "dhaniya-powder",
    slug: "dhaniya-powder",
    name: "Dhaniya Powder",
    telugu: "ధనియాల పొడి",
    category: "masalas",
    type: "Coriander powder",
    badge: "Stone-ground",
    shortDescription:
      "Stone-ground coriander, roasted just enough to keep its citrus lift.",
    description:
      "Whole coriander seeds are roasted gently and ground on stone. The powder keeps the citrus aroma that supermarket packets lose.\n\nIt is the quiet backbone of everyday Andhra cooking — add it to curries, dal, rasam and vegetable fry.",
    ingredients: ["Coriander seeds"],
    image: image("dhaniya-powder"),
    rating: 4.7,
    reviews: 340,
    variants: [
      variant("250g", 90, 120),
      variant("500g", 180, 220),
      variant("1000g", 360, 440),
    ],
  }),
];

module.exports = { podisAndMasalas };
