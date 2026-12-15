"use strict";

const brand = {
  name: "Kshatriya Foods",
  legalName: "Kshatriya Foods, Bhimavaram",
  tagline: "Authentic Andhra taste, over firewood.",
  since: 1985,
  location: "Bhimavaram, Andhra Pradesh",
  phone: "+91 88533 36669",
  phoneHref: "+918853336669",
  whatsapp: "https://wa.me/918853336669",
  instagram: "https://www.instagram.com/kshatriya_foods_bhimavaram/",
  facebook: "https://www.facebook.com/share/1BPmgVs34Z/",
  youtube: "https://www.youtube.com/@kshatriyafoodsbhimavaram9",
  freeShippingThreshold: 1250,
  standardShipping: 79,
  localPincodePrefix: "534",
  responseHours: "Monday – Saturday, 9:00 AM – 7:00 PM IST",
};

const announcements = [
  "FREE SHIPPING ON ORDERS ABOVE ₹1,250",
  "HANDMADE IN BHIMAVARAM SINCE 1985",
  "STONE-GROUND PODIS · SUN-DRIED VADIYALU",
  "PAN-INDIA DELIVERY · 10,000+ FAMILIES",
  "NO PRESERVATIVES · NO SHORTCUTS",
];

const contact = {
  addressLines: [
    "Near Dhanukondamma Temple",
    "Opposite Kalyana Mandapam, China Amiram",
    "Bhimavaram, Andhra Pradesh 534204",
    "India",
  ],
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 7:00 PM" },
    { days: "Sunday", time: "10:00 AM – 2:00 PM" },
  ],
  deliveryNote:
    "Instant delivery across Bhimavaram. Pan-India shipping for pickles, podis, masalas, sweets and vadiyalu.",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Kshatriya+Foods+Bhimavaram",
  directions:
    "Near Dhanukondamma Temple, opposite Kalyana Mandapam, China Amiram, Bhimavaram.",
};

const story = {
  kicker: "Bhimavaram · Since 1985",
  title: "A heritage of authentic taste.",
  intro:
    "Every great recipe has a story. Ours began in 1985, in a small kitchen in Bhimavaram, with a simple promise: food that is pure, wholesome and good for you.",
  founder:
    "Founded by Kalidindi Srinivasa Raju garu, Kshatriya Foods grew from a beloved local restaurant into a pantry that travels across India — without ever leaving the Godavari behind.",
  paragraphs: [
    "In an era when shortcuts and modern stoves took over, Srinivasa Raju garu believed in patience. Spices were ground on stone. Pickles were rested, not rushed. Curries were cooked over firewood until the oil separated and the aroma settled into the room.",
    "Four decades later, the same rules apply. We still slow-cook over firewood. We still buy spices whole and grind them ourselves. We still make every batch as if it is going to our own family table.",
    "What started as a restaurant in Bhimavaram now reaches homes across the country. In Bhimavaram, our hot food arrives in minutes. Everywhere else, our pickles, podis, masalas, sweets and vadiyalu are packed fresh and shipped with the same care.",
  ],
  pillars: [
    {
      title: "Traditional woodfire cooking",
      text: "Firewood gives our curries and pickles a smoky depth that a modern stove cannot copy. We take the time.",
    },
    {
      title: "Pure, organic ingredients",
      text: "Handpicked spices, cold-pressed oils and zero artificial preservatives. Every jar is made like it is for our own family.",
    },
    {
      title: "Heritage family recipes",
      text: "Recipes passed down through generations, preserving the genuine taste of Godavari home cooking.",
    },
  ],
  process: [
    { n: "01", title: "Fresh ingredients", text: "Mangoes, chillies, amla and leafy greens selected at the source." },
    { n: "02", title: "Stone-ground spices", text: "Whole spices roasted and ground slowly, never bought pre-ground." },
    { n: "03", title: "Firewood slow cooking", text: "Small batches cooked over fire until the oil and masala separate." },
    { n: "04", title: "Packed fresh", text: "Jars and pouches sealed the same week they are made." },
    { n: "05", title: "Delivered home", text: "Instant in Bhimavaram. Pan-India by courier, carefully packed." },
  ],
  stats: [
    { value: "40+", label: "Years of cooking" },
    { value: "10,000+", label: "Happy families" },
    { value: "65", label: "Pantry products" },
    { value: "0", label: "Artificial preservatives" },
  ],
  quote:
    "Pure ingredients, traditional firewood cooking and the true taste of home — that is the Kshatriya Foods guarantee.",
};

const testimonials = [
  {
    quote:
      "The gongura tastes like my grandmother's kitchen in Kakinada. I ordered one jar, then came back for six.",
    name: "Sravani P.",
    place: "Hyderabad",
  },
  {
    quote:
      "I have tried a lot of Andhra pickles online. This is the first one where the oil, the spice and the mango actually taste like home.",
    name: "Ravi K.",
    place: "Bengaluru",
  },
  {
    quote:
      "We sent the Godavari Family Box to twelve clients for Sankranti. Every single one called to ask where we bought it.",
    name: "Meera R.",
    place: "Vijayawada",
  },
];

const strips = [
  {
    title: "Mango & mustard",
    label: "Avakaya",
    image: "/assets/products/andra-avakaya.webp",
    caption: "Raw mango, hand-ground mustard and cold-pressed sesame oil.",
    link: "veg-pickles",
  },
  {
    title: "Gongura",
    label: "Sorrel",
    image: "/assets/products/gongura.webp",
    caption: "Sharp, dark and slow-cooked with garlic and dried chilli.",
    link: "veg-pickles",
  },
  {
    title: "From the fire",
    label: "Non-veg",
    image: "/assets/categories/non-veg-pickles.webp",
    caption: "Chicken, mutton, prawn and fish, cooked until the oil turns deep.",
    link: "non-veg-pickles",
  },
  {
    title: "Stone-ground",
    label: "Podis",
    image: "/assets/categories/podis.webp",
    caption: "Whole spices roasted and ground slowly, never bought pre-ground.",
    link: "podis",
  },
  {
    title: "The sweet table",
    label: "Sweets",
    image: "/assets/categories/sweets.webp",
    caption: "Laddus, palakova and paper-thin putharekulu made in small batches.",
    link: "sweets",
  },
  {
    title: "Sun & crunch",
    label: "Vadiyalu",
    image: "/assets/categories/vadiyalu.webp",
    caption: "Terrace-dried vadiyalu that turn golden in seconds.",
    link: "vadiyalu",
  },
  {
    title: "The pickle room",
    label: "Bhimavaram",
    image: "/assets/hero/pickle-jar.webp",
    caption: "Where the jars rest, the oil settles and the flavours come together.",
    link: "gift-boxes",
  },
  {
    title: "The stone grinder",
    label: "Our kitchen",
    image: "/assets/story/grinder.webp",
    caption: "Stone, patience and whole spices. The old way still works.",
    link: "story",
  },
  {
    title: "Bhimavaram",
    label: "Godavari",
    image: "/assets/story/footer-bridge.webp",
    caption: "Our home, our river, our pantry. Since 1985.",
    link: "contact",
  },
];

const faqs = [
  {
    q: "Where do you deliver?",
    a: "We deliver hot food instantly across Bhimavaram. Pickles, podis, masalas, sweets and vadiyalu ship pan-India by courier. Enter your pincode at checkout and we will confirm the delivery window.",
  },
  {
    q: "How long do the pickles last?",
    a: "Unopened jars last up to 12 months in a cool, dry place. Once opened, refrigerate and use a dry spoon. Non-veg pickles should be refrigerated and consumed within 3 months of opening.",
  },
  {
    q: "Do you use preservatives or artificial colours?",
    a: "No. We use salt, cold-pressed sesame oil, mustard and whole spices — the same way our family has preserved food for generations. There are no artificial preservatives or colours.",
  },
  {
    q: "How do I place a bulk or festive order?",
    a: "Use the festive order form on this page or call +91 88533 36669. We make custom boxes for weddings, housewarmings, corporate gifting and festivals, with handwritten notes on request.",
  },
  {
    q: "What payment methods do you accept?",
    a: "UPI, Visa, Mastercard and Razorpay. For now, our redesigned storefront records your order request and our team confirms payment and dispatch on call or WhatsApp.",
  },
  {
    q: "What is your returns policy?",
    a: "Because these are food products, opened jars cannot be returned. If a jar arrives damaged or leaking, call us within 24 hours with a photo and we will replace it or refund you.",
  },
];

const policies = [
  {
    id: "shipping",
    title: "Shipping & delivery",
    body: [
      "Bhimavaram: instant delivery for hot food and pantry items, typically within 15–60 minutes depending on the order.",
      "Pan-India: orders are packed in bubble wrap and shipped within 2–3 working days. Delivery usually takes 3–7 working days depending on the pincode.",
      "Free shipping applies to orders above ₹1,250. Below that, a flat ₹79 courier charge applies. Local Bhimavaram pincodes beginning with 534 are delivered free.",
    ],
  },
  {
    id: "returns",
    title: "Returns & refunds",
    body: [
      "Food products cannot be returned once opened. If your order arrives damaged, leaking or incorrect, contact us within 24 hours with a photo.",
      "We will arrange a replacement or a refund to the original payment method. Refunds are usually processed within 5–7 working days.",
      "For bulk and festive orders, please inspect the boxes on delivery and note any damage with the courier.",
    ],
  },
  {
    id: "terms",
    title: "Terms of service",
    body: [
      "This storefront is a redesign concept for Kshatriya Foods. Orders placed here are requests; our team confirms availability, payment and dispatch before shipping.",
      "Prices, weights, packaging and availability may change without notice. Images are representative of the product; handmade food will vary slightly from batch to batch.",
      "By placing an order you agree to receive order updates on the phone number or email you provide.",
    ],
  },
];

const seo = {
  title: "Kshatriya Foods Bhimavaram | Authentic Andhra Pickles, Podis & Sweets",
  description:
    "Handmade Andhra pickles, stone-ground podis, masalas, sweets and vadiyalu from Bhimavaram. Woodfire cooked, no preservatives, pan-India delivery. Since 1985.",
  ogImage: "/assets/hero/hero-base.webp",
};

module.exports = {
  brand,
  announcements,
  contact,
  story,
  strips,
  testimonials,
  faqs,
  policies,
  seo,
};
