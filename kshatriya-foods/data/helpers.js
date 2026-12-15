"use strict";

/* Shared helpers for the catalogue. Keeping these here means every
   product gets the same defaults and a stable, human-readable variant id. */

const image = (name) => `/assets/products/${name}.webp`;

const variant = (label, price, mrp, stock = 100) => ({
  id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  label,
  price,
  mrp,
  stock,
});

const base = {
  isVeg: true,
  rating: 4.8,
  reviews: 0,
  badge: "",
  featured: false,
  hero: false,
  reel: false,
  ingredients: [],
  storage:
    "Store in a cool, dry place. Refrigerate after opening and always use a dry spoon.",
};

const product = (data) => ({
  ...base,
  ...data,
  image: data.image || image(data.imageName || data.slug),
  variants:
    data.variants ||
    [variant(data.weight || "250g", data.price || 0, data.mrp || data.price || 0)],
});

module.exports = { image, variant, product, base };
