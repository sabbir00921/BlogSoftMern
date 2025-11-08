const { CustomError } = require("../helper/customerror");
const blogModel = require("../model/blog.model");
const { apiResponse } = require("../utils/apiresponse");
const { asyncHandaler } = require("../utils/asynchandler");
const { uploadCloudinary } = require("../helper/cloudinary");

// Create Blog
exports.createBlog = asyncHandaler(async (req, res) => {
  const { author, title } = req.body;

  // upload image into cloudinary
  let imageAsset = {};
  if (req.files && req.files.image && req.files.image.length > 0) {
    imageAsset = await uploadCloudinary(req?.files.image[0].path);
    if (!imageAsset)
      throw new CustomError(401, "Image upload failed into cloudinary");
  }
  // console.log(imageAsset);

  // Save data into database
  const blog = await blogModel.create({
    author,
    title,
    image: imageAsset || {},
  });
  if (!blog) throw new CustomError(401, "blog post creation failed!!");
  console.log(blog);

  apiResponse.sendSucess(res, 200, "blog post created successfully!!", blog);
});
// Get all blog posts
exports.getAllBlogs = asyncHandaler(async (req, res) => {
  const blogs = await blogModel.find({}).sort({ createdAt: -1 }); // latest first
  if (!blogs) throw new CustomError(404, "No blog posts found");

  apiResponse.sendSucess(res, 200, "All blog posts fetched successfully!", blogs);
});
