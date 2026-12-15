"use strict";

const { image, variant, product } = require("../helpers");

const nonVegPickles = [
  product({
    id: "chicken-boneless",
    slug: "chicken-boneless",
    name: "Chicken Boneless Pickle",
    telugu: "చికెన్ పచ్చడి",
    category: "non-veg-pickles",
    type: "Chicken pickle",
    badge: "Bestseller",
    shortDescription:
      "Boneless chicken slow-cooked in red chilli, garlic and sesame oil. Rich, hot, unmistakably Andhra.",
    description:
      "Boneless chicken is cooked in its own juices with garlic, red chilli, mustard and a generous amount of sesame oil. The pieces stay tender, and the oil turns deep red as the masala settles.\n\nThis is the jar that disappears fastest at our counter — serve it with hot rice, ghee, or a soft parotta. Refrigerate after opening; always use a dry spoon.",
    ingredients: ["Boneless chicken", "Red chilli", "Garlic", "Mustard", "Sesame oil"],
    image: image("chicken-boneless"),
    rating: 4.9,
    reviews: 1400,
    featured: true,
    hero: true,
    reel: true,
    heroTag: "The bestseller",
    isVeg: false,
    storage: "Keep refrigerated. Use a dry spoon. Consume within 3 months of opening.",
    variants: [
      variant("250g", 269, 299),
      variant("500g", 538, 600),
      variant("1000g", 1076, 1199),
    ],
  }),
  product({
    id: "chicken-pickle",
    slug: "chicken-pickle",
    name: "Chicken Pickle",
    telugu: "చికెన్ పచ్చడి",
    category: "non-veg-pickles",
    type: "Chicken pickle",
    badge: "Bone-in",
    shortDescription:
      "Bone-in chicken pickle with roasted spices and a deep sesame-oil finish.",
    description:
      "Bone-in chicken is roasted with whole spices, then simmered in a dark, tangy masala until the oil separates. The bones give the pickle an extra depth that boneless pieces cannot match.\n\nIt is a proper Sunday jar — hot, rich and best eaten with rice and a spoon of ghee.",
    ingredients: ["Chicken", "Red chilli", "Garlic", "Whole spices", "Sesame oil"],
    image: image("chicken-pickle"),
    rating: 4.8,
    reviews: 680,
    isVeg: false,
    storage: "Keep refrigerated. Use a dry spoon. Consume within 3 months of opening.",
    variants: [
      variant("250g", 229, 249),
      variant("500g", 458, 499),
      variant("1000g", 916, 999),
    ],
  }),
  product({
    id: "mutton",
    slug: "mutton",
    name: "Mutton Pickle",
    telugu: "మటన్ పచ్చడి",
    category: "non-veg-pickles",
    type: "Mutton pickle",
    badge: "Celebration jar",
    shortDescription:
      "Tender mutton, dark spice and slow-cooked oil — a celebration in a jar.",
    description:
      "Mutton is cooked slowly in a dark masala of red chilli, garlic, cloves and sesame oil until it is tender enough to fall apart. The pickle is rich, almost smoky, with a long, warm finish.\n\nThis is the jar we make for weddings, housewarmings and the days that deserve something special.",
    ingredients: ["Mutton", "Red chilli", "Garlic", "Cloves", "Sesame oil"],
    image: image("mutton"),
    rating: 4.9,
    reviews: 520,
    featured: true,
    hero: true,
    reel: true,
    heroTag: "The celebration jar",
    isVeg: false,
    storage: "Keep refrigerated. Use a dry spoon. Consume within 3 months of opening.",
    variants: [variant("500g", 799, 899), variant("1000g", 1499, 1600)],
  }),
  product({
    id: "prawns-pickle",
    slug: "prawns-pickle",
    name: "Prawns Pickle",
    telugu: "రొయ్యల పచ్చడి",
    category: "non-veg-pickles",
    type: "Prawn pickle",
    badge: "Coastal heat",
    shortDescription:
      "Juicy prawns in a fiery red masala, cooked until the oil turns deep orange.",
    description:
      "Fresh prawns are cleaned, lightly fried and folded into a red chilli masala with garlic and tamarind. The oil takes on a deep orange colour, and the prawns stay plump and sweet beneath the heat.\n\nServe with rice, dosa or a warm appam. A little jar goes a long way.",
    ingredients: ["Prawns", "Red chilli", "Garlic", "Tamarind", "Sesame oil"],
    image: image("prawns-pickle"),
    rating: 4.8,
    reviews: 610,
    reel: true,
    isVeg: false,
    storage: "Keep refrigerated. Use a dry spoon. Consume within 3 months of opening.",
    variants: [
      variant("250g", 350, 420),
      variant("500g", 700, 800),
      variant("1000g", 1400, 1599),
    ],
  }),
  product({
    id: "fish-pickle",
    slug: "fish-pickle",
    name: "Fish Pickle",
    telugu: "చేపల పచ్చడి",
    category: "non-veg-pickles",
    type: "Fish pickle",
    badge: "Godavari catch",
    shortDescription:
      "Godavari fish, tamarind and chilli — tangy, spicy and made for rice.",
    description:
      "Fresh fish is marinated in salt and turmeric, fried until firm, then packed into a tamarind-red chilli masala. The fish stays meaty and the masala is sharp and tangy.\n\nIt is a coastal Andhra classic — eat it with hot rice, rasam or a simple dal.",
    ingredients: ["Fish", "Tamarind", "Red chilli", "Garlic", "Sesame oil"],
    image: image("fish-pickle"),
    rating: 4.7,
    reviews: 440,
    isVeg: false,
    storage: "Keep refrigerated. Use a dry spoon. Consume within 3 months of opening.",
    variants: [variant("500g", 399, 499), variant("1000g", 798, 899)],
  }),
  product({
    id: "koramenu",
    slug: "koramenu",
    name: "Koramenu Pickle",
    telugu: "కొరమేను పచ్చడి",
    category: "non-veg-pickles",
    type: "Fish pickle",
    badge: "Premium catch",
    shortDescription:
      "A premium koramenu fish pickle with a dense, dark masala and a long finish.",
    description:
      "Koramenu is the fish Andhra cooks save for guests. We fry it gently, then bury it in a dark masala of red chilli, garlic, mustard and sesame oil.\n\nThe pickle is dense, fiery and deeply savoury. Serve it with rice and ghee, or alongside a simple rasam.",
    ingredients: ["Koramenu fish", "Red chilli", "Garlic", "Mustard", "Sesame oil"],
    image: image("koramenu"),
    rating: 4.9,
    reviews: 320,
    isVeg: false,
    storage: "Keep refrigerated. Use a dry spoon. Consume within 3 months of opening.",
    variants: [variant("500g", 699, 799), variant("1000g", 1398, 1499)],
  }),
];

module.exports = { nonVegPickles };
