"use strict";

const { image, variant, product } = require("../helpers");

const sweets = [
  product({
    id: "ravva-laddu",
    slug: "ravva-laddu",
    name: "Ravva Laddu",
    telugu: "రవ్వ లడ్డు",
    category: "sweets",
    type: "Semolina laddu",
    badge: "Hand-rolled",
    shortDescription:
      "Semolina, ghee and cardamom rolled by hand — crumbly, warm and never too sweet.",
    description:
      "Fine semolina is roasted in ghee until it turns the colour of pale gold, then mixed with sugar, cardamom and cashews. Each laddu is rolled by hand while the mixture is still warm.\n\nThey are crumbly, fragrant and just sweet enough. Store them in an airtight box and they will keep for a week — if they last that long.",
    ingredients: ["Semolina", "Ghee", "Sugar", "Cardamom", "Cashews"],
    image: image("ravva-laddu"),
    rating: 4.9,
    reviews: 870,
    featured: true,
    variants: [variant("500g", 300, 359), variant("1000g", 600, 699)],
  }),
  product({
    id: "sunni-laddu",
    slug: "sunni-laddu",
    name: "Sunni Laddu",
    telugu: "సున్ని లడ్డు",
    category: "sweets",
    type: "Roasted gram laddu",
    badge: "Melt in the mouth",
    shortDescription:
      "Roasted gram, ghee and jaggery, pressed into dense, melting rounds.",
    description:
      "Roasted gram is ground fine, then mixed with melted jaggery and ghee until it holds together. The laddus are dense, nutty and melt the moment they hit your tongue.\n\nThis is the sweet we make for festivals and temple visits — simple, old-fashioned and deeply comforting.",
    ingredients: ["Roasted gram", "Jaggery", "Ghee", "Cardamom"],
    image: image("sunni-laddu"),
    rating: 4.8,
    reviews: 610,
    featured: true,
    variants: [variant("500g", 350, 400), variant("1000g", 700, 799)],
  }),
  product({
    id: "nuvvula-laddu",
    slug: "nuvvula-laddu",
    name: "Nuvvula Laddu",
    telugu: "నువ్వుల లడ్డు",
    category: "sweets",
    type: "Sesame laddu",
    badge: "Winter classic",
    shortDescription:
      "Sesame and jaggery with a whisper of cardamom — winter sweetness in every bite.",
    description:
      "White sesame is roasted until it pops, then combined with jaggery syrup and a little cardamom. The mixture is pressed into small, firm laddus while warm.\n\nThey are nutty, sweet and slightly smoky — the taste of a Godavari winter afternoon.",
    ingredients: ["Sesame seeds", "Jaggery", "Cardamom", "Ghee"],
    image: image("nuvvula-laddu"),
    rating: 4.8,
    reviews: 500,
    variants: [variant("500g", 300, 350), variant("1000g", 600, 699)],
  }),
  product({
    id: "palakova-billa",
    slug: "palakova-billa",
    name: "Palakova Billa",
    telugu: "పాలకోవ బిళ్ళ",
    category: "sweets",
    type: "Milk sweet",
    badge: "Slow reduced",
    shortDescription:
      "Slow-reduced milk, folded thin and cut into rich, milky squares.",
    description:
      "Full-fat milk is simmered for hours until it reduces to a soft, grainy mass. It is then spread thin, cooled and cut into squares.\n\nPalakova is rich, milky and gently sweet. Keep it cool and eat it within a few days — it does not need anything alongside.",
    ingredients: ["Milk", "Sugar", "Ghee", "Cardamom"],
    image: image("palakova-billa"),
    rating: 4.9,
    reviews: 720,
    variants: [variant("500g", 300, 350), variant("1000g", 600, 699)],
  }),
  product({
    id: "dry-fruit-putharekulu",
    slug: "dry-fruit-putharekulu",
    name: "Dry Fruit Putharekulu",
    telugu: "డ్రై ఫ్రూట్ పుత్రేకులు",
    category: "sweets",
    type: "Putharekulu",
    badge: "Festive favourite",
    shortDescription:
      "Paper-thin rice starch sheets, ghee, jaggery and a generous scatter of dry fruit.",
    description:
      "Putharekulu are made from rice starch sheets so thin they are almost transparent. We layer them with ghee, jaggery and a generous mix of cashews, almonds and pistachios.\n\nEach piece is delicate, crisp and rich. They are the sweet we send when we want someone to feel properly celebrated.",
    ingredients: ["Rice starch sheets", "Ghee", "Jaggery", "Cashews", "Almonds", "Pistachios"],
    image: image("dry-fruit-putharekulu"),
    rating: 5.0,
    reviews: 640,
    featured: true,
    variants: [variant("250g", 300, 350), variant("500g", 600, 699)],
  }),
  product({
    id: "bellam-putharekulu",
    slug: "bellam-putharekulu",
    name: "Bellam Putharekulu with Ghee",
    telugu: "బెల్లం పుత్రేకులు",
    category: "sweets",
    type: "Putharekulu",
    badge: "The original",
    shortDescription:
      "The classic Godavari sweet: rice paper, bellam and ghee, made in small batches.",
    description:
      "This is the original putharekulu — rice paper, dark jaggery and a brush of warm ghee. The sheets are folded while the jaggery is still soft, so each piece shatters and melts at once.\n\nMade in small batches because the paper is fragile and the jaggery waits for no one.",
    ingredients: ["Rice starch sheets", "Jaggery", "Ghee"],
    image: image("bellam-putharekulu"),
    rating: 4.9,
    reviews: 830,
    variants: [variant("250g", 250, 300), variant("500g", 500, 599)],
  }),
];

module.exports = { sweets };
