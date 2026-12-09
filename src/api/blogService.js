
import API from "./axios";

// Get all blog posts
export const getAllBlogs = async () => {
  const response = await API.get("/blogs");
  return response.data;
};

// Get a single blog post
export const getBlogById = async (id) => {
  const response = await API.get(`/blogs/${id}`);
  return response.data;
};

// Create a blog post
export const createBlog = async (formData) => {
  const response = await API.post("/blogs", formData);
  return response.data;
};

// Update a blog post
export const updateBlog = async (id, formData) => {
  const response = await API.put(`/blogs/${id}`, formData);
  return response.data;
};

// Delete a blog post
export const deleteBlog = async (id) => {
  const response = await API.delete(`/blogs/${id}`);
  return response.data;
};
