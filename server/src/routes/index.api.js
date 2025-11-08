const express = require("express");
const _ = express.Router();

_.use("/blog", require("./api/home.api"));

module.exports = _;