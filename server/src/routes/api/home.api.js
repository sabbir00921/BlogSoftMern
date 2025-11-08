const express = require("express");
const _ = express.Router();
const { upload } = require("../../middleware/multer.middleware");
const blogController = require("../../controller/blog.controller");

_.route("/create").post(
  upload.fields([{ name: "image", maxCount: 1 }]),
  blogController.createBlog
);
_.route("/allPost").get(blogController.getAllBlogs);

module.exports = _;
