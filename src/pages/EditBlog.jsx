
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ImagePlus,
  CalendarDays,
  Save,
  X,
  LoaderCircle,
} from "lucide-react";

import {
  getBlogById,
  updateBlog,
} from "../api/blogService";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    publishDate: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");
  const [notFound, setNotFound] = useState(false);

  // Load existing blog from backend
  useEffect(() => {
    let active = true;

    const fetchBlog = async () => {
      try {
        setLoading(true);

        const response = await getBlogById(id);

        if (!active) return;

        if (response.success && response.blog) {
          const blog = response.blog;

          setFormData({
            title: blog.title || "",
            description: blog.description || "",
            publishDate: blog.publish_date
              ? String(blog.publish_date).slice(0, 10)
              : "",
          });

          const imagePath = blog.image || "";

          setPreview(
            imagePath
              ? `http://localhost:5000${imagePath.startsWith("/") ? "" : "/"}${imagePath}`
              : ""
          );
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error("Fetch blog error:", error);

        if (active) {
          if (error.response?.status === 404) {
            setNotFound(true);
          } else {
            setServerError(
              error.response?.data?.message ||
              "Unable to load blog."
            );
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchBlog();

    return () => {
      active = false;
    };
  }, [id]);

  // Clean up temporary image preview
  useEffect(() => {
    if (!preview.startsWith("blob:")) return;

    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setServerError("");
  };

  // Handle image upload
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        image: "Only JPG, PNG, WEBP and GIF images are allowed.",
      }));

      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: "Image size must not exceed 5MB.",
      }));

      e.target.value = "";
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));

    setErrors((prev) => ({
      ...prev,
      image: "",
    }));
  };

  // Remove image preview
  const removeImage = () => {
    setImage(null);
    setPreview("");

    const input = document.getElementById("blog-image");

    if (input) input.value = "";

    setErrors((prev) => ({
      ...prev,
      image: "",
    }));
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Blog title is required.";
    } else if (formData.title.trim().length < 5) {
      newErrors.title = "Title must contain at least 5 characters.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required.";
    } else if (formData.description.trim().length < 20) {
      newErrors.description =
        "Description must contain at least 20 characters.";
    }

    if (!formData.publishDate) {
      newErrors.publishDate = "Publish date is required.";
    }

    // Existing image can remain; replacement is optional
    if (!preview) {
      newErrors.image = "Please upload a blog image.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Update blog through backend API
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setSaving(true);
      setServerError("");

      const blogData = new FormData();

      blogData.append("title", formData.title.trim());
      blogData.append("description", formData.description.trim());
      blogData.append("category", "General");
      blogData.append("author", "Admin");
      blogData.append("publish_date", formData.publishDate);

      // Send image only if a new image is selected
      if (image) {
        blogData.append("image", image);
      }

      const response = await updateBlog(id, blogData);

      if (response.success) {
        alert("Blog updated successfully!");
        navigate(`/blog/${id}`);
      } else {
        setServerError(
          response.message || "Unable to update blog."
        );
      }
    } catch (error) {
      console.error("Update blog error:", error);
      console.error("Backend response:", error.response?.data);

      setServerError(
        error.response?.data?.message ||
        "Failed to update blog. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gap-3 text-gray-500">
        <LoaderCircle className="animate-spin" size={22} />
        Loading blog...
      </div>
    );
  }

  // Blog not found
  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5">
        <h1 className="text-3xl font-bold">
          Blog Not Found
        </h1>

        <Link
          to="/"
          className="mt-6 bg-black text-white px-6 py-3 rounded-full"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafafa] px-4 py-8 sm:px-6 sm:py-12">

      <div className="mx-auto w-full max-w-4xl">

        <Link
          to={`/blog/${id}`}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black mb-7 sm:mb-8"
        >
          <ArrowLeft size={17} />
          Back to blog
        </Link>

        <div className="mb-8 sm:mb-10">

          <span className="text-orange-500 text-xs sm:text-sm font-bold uppercase tracking-widest">
            Manage Content
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-3">
            Edit your story.
          </h1>

          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Update your blog information and save your changes.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-100 rounded-2xl sm:rounded-3xl p-4 sm:p-7 md:p-10 shadow-sm"
        >

          {serverError && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
            >
              {serverError}
            </div>
          )}

          {/* Title */}
          <div className="mb-7">

            <label className="block text-sm font-semibold mb-3">
              Blog Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title..."
              className="w-full border border-gray-200 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 outline-none focus:border-orange-500 transition"
            />

            {errors.title && (
              <p className="text-red-500 text-sm mt-2">
                {errors.title}
              </p>
            )}

          </div>

          {/* Description */}
          <div className="mb-7">

            <label className="block text-sm font-semibold mb-3">
              Blog Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={8}
              placeholder="Write your blog content..."
              className="w-full border border-gray-200 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 outline-none focus:border-orange-500 transition resize-y"
            />

            <p className="text-gray-400 text-xs mt-2">
              {formData.description.length} characters
            </p>

            {errors.description && (
              <p className="text-red-500 text-sm mt-2">
                {errors.description}
              </p>
            )}

          </div>

          {/* Image */}
          <div className="mb-7">

            <label className="block text-sm font-semibold mb-3">
              Featured Image
            </label>

            {preview && (
              <div className="relative rounded-2xl overflow-hidden mb-4 bg-gray-100">

                <img
                  src={preview}
                  alt="Blog preview"
                  className="w-full h-52 sm:h-72 object-cover"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  aria-label="Remove image"
                  className="absolute top-3 right-3 bg-white rounded-full p-2 shadow hover:bg-red-50"
                >
                  <X size={18} />
                </button>

              </div>
            )}

            <label
              htmlFor="blog-image"
              className="border-2 border-dashed border-gray-200 rounded-xl p-5 sm:p-6 flex flex-wrap items-center justify-center gap-3 cursor-pointer hover:border-orange-400 transition"
            >
              <ImagePlus className="text-orange-500" size={22} />

              <span className="text-sm font-medium">
                Upload a replacement image
              </span>

              <input
                id="blog-image"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
                className="hidden"
              />

            </label>

            {errors.image && (
              <p className="text-red-500 text-sm mt-2">
                {errors.image}
              </p>
            )}

            <p className="text-gray-400 text-xs mt-2">
              JPG, PNG, WEBP or GIF. Maximum 5MB. Existing image is retained if you don't replace it.
            </p>

          </div>

          {/* Publish Date */}
          <div className="mb-8 sm:mb-9">

            <label className="block text-sm font-semibold mb-3">
              Publish Date
            </label>

            <div className="relative">

              <CalendarDays
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="date"
                name="publishDate"
                value={formData.publishDate}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 sm:py-4 outline-none focus:border-orange-500"
              />

            </div>

            {errors.publishDate && (
              <p className="text-red-500 text-sm mt-2">
                {errors.publishDate}
              </p>
            )}

          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 border-t border-gray-100 pt-6 sm:pt-7">

            <Link
              to={`/blog/${id}`}
              className="px-7 py-3.5 sm:py-4 text-center rounded-full border border-gray-200 font-semibold text-sm hover:bg-gray-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={saving}
              className="px-7 py-3.5 sm:py-4 rounded-full bg-black text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-orange-500 transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {saving ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Save Changes
                </>
              )}
            </button>

          </div>

        </form>

      </div>

    </main>
  );
};

export default EditBlog;
