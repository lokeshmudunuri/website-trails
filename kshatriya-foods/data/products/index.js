"use strict";

const { vegPickles } = require("./veg-pickles");
const { nonVegPickles } = require("./non-veg-pickles");
const { podisAndMasalas } = require("./podis-masalas");
const { sweets } = require("./sweets");
const { vadiyalu } = require("./vadiyalu");
const { boxes } = require("./boxes");

const products = [
  ...vegPickles,
  ...nonVegPickles,
  ...podisAndMasalas,
  ...sweets,
  ...vadiyalu,
  ...boxes,
];

module.exports = { products };
