
const BLOGS_KEY = "blogs";
const DELETED_BLOGS_KEY = "deletedBlogIds";

// Get saved blogs
const getStoredBlogs = () => {
  return JSON.parse(localStorage.getItem(BLOGS_KEY) || "[]");
};

// Get deleted sample blog IDs
const getDeletedIds = () => {
  return JSON.parse(
    localStorage.getItem(DELETED_BLOGS_KEY) || "[]"
  );
};

// Get all blogs
export const getAllBlogs = (sampleBlogs) => {
  const storedBlogs = getStoredBlogs();
  const deletedIds = new Set(getDeletedIds().map(String));

  const savedIds = new Set(
    storedBlogs.map((blog) => String(blog.id))
  );

  const remainingSamples = sampleBlogs.filter(
    (blog) =>
      !deletedIds.has(String(blog.id)) &&
      !savedIds.has(String(blog.id))
  );

  return [...storedBlogs, ...remainingSamples];
};

// Save or update a blog
export const saveBlog = (newBlog) => {
  const storedBlogs = getStoredBlogs();

  const exists = storedBlogs.some(
    (blog) => String(blog.id) === String(newBlog.id)
  );

  let updatedBlogs;

  if (exists) {
    updatedBlogs = storedBlogs.map((blog) =>
      String(blog.id) === String(newBlog.id)
        ? newBlog
        : blog
    );
  } else {
    updatedBlogs = [newBlog, ...storedBlogs];
  }

  localStorage.setItem(
    BLOGS_KEY,
    JSON.stringify(updatedBlogs)
  );

  // Restore a blog if it was previously marked deleted
  const updatedDeletedIds = getDeletedIds().filter(
    (deletedId) => String(deletedId) !== String(newBlog.id)
  );

  localStorage.setItem(
    DELETED_BLOGS_KEY,
    JSON.stringify(updatedDeletedIds)
  );
};

// Delete a blog
export const deleteBlog = (id) => {
  const storedBlogs = getStoredBlogs();

  const updatedBlogs = storedBlogs.filter(
    (blog) => String(blog.id) !== String(id)
  );

  localStorage.setItem(
    BLOGS_KEY,
    JSON.stringify(updatedBlogs)
  );

  const deletedIds = getDeletedIds();

  if (!deletedIds.some((deletedId) => String(deletedId) === String(id))) {
    deletedIds.push(id);
  }

  localStorage.setItem(
    DELETED_BLOGS_KEY,
    JSON.stringify(deletedIds)
  );
};
