
import axios from "axios";

const API = axios.create({
  baseURL: "https://blog-backend-2-bflc.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const SERVER_URL =
  "https://blog-backend-2-bflc.onrender.com";

export default API;
