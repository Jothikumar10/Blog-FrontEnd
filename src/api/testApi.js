
import API from "./axios";

export const testBackend = async () => {
  try {
    const response = await API.get("/blogs");
    console.log("Backend connected:", response.data);
  } catch (error) {
    console.error("Backend connection failed:", error.message);
  }
};
