"use strict";

const { categories } = require("./categories");
const { products } = require("./products");
const {
  brand,
  announcements,
  contact,
  story,
  strips,
  testimonials,
  faqs,
  policies,
  seo,
} = require("./story");
const { offers, nights, coupons } = require("./offers");
const { chapters } = require("./chapters");

const categoriesWithCounts = categories.map((category) => ({
  ...category,
  count: products.filter((product) => product.category === category.id).length,
}));

const productCategoryMap = Object.fromEntries(
  categoriesWithCounts.map((category) => [category.id, category])
);

const enrichedProducts = products.map((product) => {
  const category = productCategoryMap[product.category];
  return {
    ...product,
    categoryName: category ? category.name : "Pantry",
    categoryTelugu: category ? category.telugu : "",
    fromPrice: Math.min(...product.variants.map((variant) => variant.price)),
    maxMrp: Math.max(...product.variants.map((variant) => variant.mrp)),
  };
});

const productMap = Object.fromEntries(
  enrichedProducts.map((product) => [product.slug, product])
);

const publicCoupons = coupons.map(
  ({ code, label, type, value, maxDiscount, minSubtotal, giftOnly, note }) => ({
    code,
    label,
    type,
    value,
    maxDiscount,
    minSubtotal,
    giftOnly,
    note,
  })
);

const content = {
  brand,
  announcements,
  categories: categoriesWithCounts,
  products: enrichedProducts,
  offers,
  nights,
  chapters,
  testimonials,
  faqs,
  policies,
  contact,
  story,
  strips,
  seo,
  coupons: publicCoupons,
  shipping: {
    freeShippingThreshold: brand.freeShippingThreshold,
    standardShipping: brand.standardShipping,
    localPincodePrefix: brand.localPincodePrefix,
  },
};

function catalogError(message, status = 400) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function getProduct(slug) {
  return productMap[slug] || null;
}

function findCoupon(code) {
  if (!code) return null;
  return (
    coupons.find(
      (coupon) => coupon.code.toLowerCase() === String(code).trim().toLowerCase()
    ) || null
  );
}

function validateItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw catalogError("Your box is empty.");
  }
  if (items.length > 40) {
    throw catalogError("That is a very large box. Please call us for bulk orders.");
  }

  return items.map((line) => {
    const product = getProduct(line.productId || line.slug);
    if (!product) {
      throw catalogError("One of the products is no longer available.");
    }
    const variant =
      product.variants.find((item) => item.id === line.variantId) ||
      product.variants[0];
    if (!variant) {
      throw catalogError(`No pack size selected for ${product.name}.`);
    }
    if (variant.stock === 0) {
      throw catalogError(`${product.name} (${variant.label}) is out of stock.`);
    }
    const qty = Math.max(1, Math.min(20, Number(line.qty) || 1));
    return {
      product,
      variant,
      qty,
      lineTotal: variant.price * qty,
    };
  });
}

function computeTotals({ items, couponCode = "", pincode = "" } = {}) {
  const lines = validateItems(items);
  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const giftBoxSubtotal = lines
    .filter((line) => line.product.category === "gift-boxes")
    .reduce((sum, line) => sum + line.lineTotal, 0);

  let coupon = null;
  let discount = 0;
  let couponFreeShipping = false;

  if (couponCode) {
    coupon = findCoupon(couponCode);
    if (!coupon) {
      throw catalogError("That coupon code is not valid.");
    }
    if (subtotal < coupon.minSubtotal) {
      throw catalogError(
        `${coupon.code} needs an order of at least ₹${coupon.minSubtotal}.`
      );
    }
    if (coupon.giftOnly && giftBoxSubtotal === 0) {
      throw catalogError(`${coupon.code} is valid on gift boxes only.`);
    }
    if (coupon.type === "percent") {
      const eligible = coupon.giftOnly ? giftBoxSubtotal : subtotal;
      discount = Math.min(
        Math.round((eligible * coupon.value) / 100),
        coupon.maxDiscount || Infinity
      );
    } else if (coupon.type === "shipping") {
      couponFreeShipping = true;
    }
  }

  const postDiscount = Math.max(0, subtotal - discount);
  const isLocal = String(pincode).trim().startsWith(brand.localPincodePrefix);
  const shipping =
    postDiscount === 0 ||
    postDiscount >= brand.freeShippingThreshold ||
    couponFreeShipping ||
    isLocal
      ? 0
      : brand.standardShipping;

  const total = postDiscount + shipping;

  return {
    items: lines.map((line) => ({
      productId: line.product.id,
      slug: line.product.slug,
      name: line.product.name,
      telugu: line.product.telugu,
      image: line.product.image,
      variantId: line.variant.id,
      variantLabel: line.variant.label,
      price: line.variant.price,
      mrp: line.variant.mrp,
      qty: line.qty,
      lineTotal: line.lineTotal,
      isVeg: line.product.isVeg,
      category: line.product.category,
    })),
    subtotal,
    giftBoxSubtotal,
    discount,
    shipping,
    total,
    coupon: coupon
      ? { code: coupon.code, label: coupon.label, note: coupon.note }
      : null,
    freeShippingThreshold: brand.freeShippingThreshold,
    isLocal,
  };
}

module.exports = {
  content,
  products: enrichedProducts,
  categories: categoriesWithCounts,
  chapters,
  offers,
  nights,
  coupons,
  publicCoupons,
  getProduct,
  findCoupon,
  computeTotals,
  catalogError,
};
