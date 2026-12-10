
import axios from "axios";

// ------------------------------------
// BACKEND SERVER URL
// ------------------------------------

export const SERVER_URL =
  "https://blog-backend-2-bflc.onrender.com";

// ------------------------------------
// AXIOS CONFIGURATION
// ------------------------------------

const API = axios.create({
  baseURL: `${SERVER_URL}/api`,
  withCredentials: true,
});

// ------------------------------------
// IMAGE URL HELPER
// ------------------------------------

export const getImageUrl = (imagePath) => {
  if (!imagePath) {
    return "";
  }

  const image = String(imagePath).trim();

  // Fix old localhost image URLs
  if (
    image.startsWith("http://localhost:5000") ||
    image.startsWith("http://127.0.0.1:5000")
  ) {
    return image.replace(
      /^http:\/\/(localhost|127\.0\.0\.1):5000/,
      SERVER_URL
    );
  }

  // Already a production URL
  if (image.startsWith("https://")) {
    return image;
  }

  // Relative uploads path
  if (image.startsWith("/uploads/")) {
    return `${SERVER_URL}${image}`;
  }

  // Uploads path without leading slash
  if (image.startsWith("uploads/")) {
    return `${SERVER_URL}/${image}`;
  }

  // Handle other HTTP URLs
  if (image.startsWith("http://")) {
    return image.replace(/^http:\/\//, "https://");
  }

  // Return other paths unchanged
  return image;
};

// ------------------------------------
// EXPORT API
// ------------------------------------

export default API;
