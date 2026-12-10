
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

  headers: {
    "Content-Type": "application/json",
  },
});

// ------------------------------------
// IMAGE URL HELPER
// ------------------------------------

export const getImageUrl = (imagePath) => {
  if (!imagePath) {
    return "";
  }

  // Already a complete URL
  if (imagePath.startsWith("https://")) {
    return imagePath;
  }

  // Convert old localhost image URLs to Render URLs
  if (imagePath.startsWith("http://localhost:5000")) {
    return imagePath.replace(
      "http://localhost:5000",
      SERVER_URL
    );
  }

  // Convert relative upload paths
  if (imagePath.startsWith("/uploads/")) {
    return `${SERVER_URL}${imagePath}`;
  }

  // Handle upload paths without leading slash
  if (imagePath.startsWith("uploads/")) {
    return `${SERVER_URL}/${imagePath}`;
  }

  return imagePath;
};

// ------------------------------------
// EXPORT API
// ------------------------------------

export default API;
