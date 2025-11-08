const mongoose = require("mongoose");
const { Schema } = mongoose;
require("dotenv").config();

const blogSchema = new Schema(
  {
    author: {
      type: String,
      trim: true,
      default: null,
    },
    title: {
      type: String,
      trim: true,
    },
    image: {},
  },
  { timestamps: true }
);

module.exports = mongoose.model("Blog", blogSchema);
