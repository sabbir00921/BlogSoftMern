import React, { useEffect, useState } from "react";
import axios from "axios";

const BlogFeed = () => {
  const [postText, setPostText] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [posts, setPosts] = useState([]);

  // Handle file change and show preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };
  // fetch all data
  const fetchPosts = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:3000/api/v1/blog/allPost"
      );
      if (data && Array.isArray(data.data)) {
        const mappedPosts = data.data.map((post) => ({
          id: post._id,
          author: post.author,
          title: post.title,
          imageUrl: post.image?.secure_url || null,
        }));
        setPosts(mappedPosts);
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Handle new post
  const handlePost = async () => {
    if (!postText.trim() && !image) {
      alert("Write something or upload an image!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("author", "Sabbir Hossain");
      formData.append("title", postText);
      if (image) formData.append("image", image);

      const { data } = await axios.post(
        "http://localhost:3000/api/v1/blog/create",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // Update local UI with backend response
      const newPost = {
        id: data.data._id,
        author: data.data.author,
        title: data.data.title,
        imageUrl: data.data.image?.secure_url || null,
      };

      setPosts([newPost, ...posts]);
      setPostText("");
      setImage(null);
      setPreview(null);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload post!");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-6 space-y-6">
      {/* Upload / Create Post Section */}
      <div className="bg-white rounded-2xl shadow p-4">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />
          <input
            type="text"
            placeholder="What's on your mind, Sabbir?"
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 focus:outline-none"
          />
        </div>

        {/* Image Preview */}
        {preview && (
          <div className="mt-3 relative">
            <img
              src={preview}
              alt="Preview"
              className="rounded-xl w-full object-cover max-h-72"
            />
            <button
              onClick={() => {
                setImage(null);
                setPreview(null);
              }}
              className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs"
            >
              ✕ Remove
            </button>
          </div>
        )}

        {/* Upload Buttons */}
        <div className="flex justify-around items-center mt-4 border-t pt-3 text-sm text-gray-600">
          <label className="flex items-center gap-1 hover:text-blue-600 cursor-pointer">
            📷 Photo
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </label>
          <button
            onClick={handlePost}
            className="bg-blue-600 text-white px-4 py-1 rounded-full hover:bg-blue-700"
          >
            Post
          </button>
        </div>
      </div>

      {/* Posts Section */}
      <div className="space-y-4">
        {posts.length > 0 &&
          posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-2xl shadow p-4 hover:shadow-md transition"
            >
              <div className="flex items-center gap-3 mb-2">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="Profile"
                  className="w-8 h-8 rounded-full"
                />
                <h3 className="font-semibold">{post.author}</h3>
              </div>
              <p className="text-gray-700 mb-2">{post.title}</p>
              {post.imageUrl && (
                <img
                  src={post.imageUrl}
                  alt="Post"
                  className="rounded-xl w-full object-cover max-h-96"
                />
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default BlogFeed;
