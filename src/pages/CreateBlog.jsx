
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  CalendarDays,
  Send,
  X,
  LoaderCircle,
  Sparkles,
  BookOpen,
  Clock3,
  Eye,
  PenLine,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import { createBlog } from "../api/blogService";

const CreateBlog = () => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    publishDate: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const animation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 25 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.6, ease: "easeOut" },
      };

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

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
    setSuccessMessage("");
  };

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

    setServerError("");
  };

  const removeImage = () => {
    setImage(null);
    setPreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setErrors((prev) => ({
      ...prev,
      image: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Please enter a blog title.";
    } else if (formData.title.trim().length < 5) {
      newErrors.title = "Title must contain at least 5 characters.";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Please write your blog content.";
    } else if (formData.description.trim().length < 20) {
      newErrors.description =
        "Description must contain at least 20 characters.";
    }

    if (!formData.publishDate) {
      newErrors.publishDate = "Please select a publish date.";
    }

    if (!image) {
      newErrors.image = "Please upload a featured image.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);
      setServerError("");
      setSuccessMessage("");

      const blogData = new FormData();

      blogData.append("title", formData.title.trim());
      blogData.append("description", formData.description.trim());
      blogData.append("category", "General");
      blogData.append("author", "Admin");
      blogData.append("publish_date", formData.publishDate);
      blogData.append("image", image);

      const response = await createBlog(blogData);

      if (response.success) {
        setSuccessMessage("Your story has been published successfully!");

        setTimeout(() => {
          navigate("/");
        }, 1200);
      } else {
        setServerError(response.message || "Unable to publish your blog.");
      }
    } catch (error) {
      console.error("Create blog error:", error);

      setServerError(
        error.response?.data?.message ||
          "Something went wrong. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const wordCount = formData.description
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#f7f7f5] px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">

      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 35, 0],
                  y: [0, -25, 0],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-orange-300/20 blur-[110px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -30, 0],
                  y: [0, 30, 0],
                }
          }
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-amber-200/20 blur-[110px]"
        />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl">

        {/* Top navigation */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center justify-between"
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-600"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white transition group-hover:-translate-x-1 group-hover:border-orange-200 group-hover:bg-orange-50">
              <ArrowLeft size={17} />
            </span>
            Back to home
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-semibold text-gray-500 shadow-sm backdrop-blur sm:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Your creative space
          </div>
        </motion.div>

        {/* Page heading */}
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-10 grid items-end gap-6 md:grid-cols-[1fr_auto]"
        >
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-600">
              <Sparkles size={14} />
              Create something meaningful
            </div>

            <h1 className="max-w-3xl text-4xl font-black leading-[1.08] tracking-tight text-[#171717] sm:text-5xl md:text-6xl">
              Your next story
              <br />
              starts <span className="text-orange-500">here.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              Turn your thoughts into stories. Share your knowledge,
              experiences, and ideas with the BlogSphere community.
            </p>
          </div>

          <motion.div
            whileHover={shouldReduceMotion ? {} : { rotate: 5, scale: 1.05 }}
            className="hidden h-24 w-24 items-center justify-center rounded-[28px] border border-orange-100 bg-white shadow-[0_20px_60px_-25px_rgba(249,115,22,0.5)] md:flex"
          >
            <BookOpen size={42} strokeWidth={1.3} className="text-orange-500" />
          </motion.div>
        </motion.section>

        {/* Main layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_350px] xl:gap-10">

          {/* Create form */}
          <motion.section
            {...animation}
            className="min-w-0"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-[28px] border border-white bg-white/90 p-5 shadow-[0_25px_80px_-35px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:rounded-[32px] sm:p-8 lg:p-10"
            >

              {/* Form header */}
              <div className="mb-9 flex items-center justify-between border-b border-gray-100 pb-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                    <PenLine size={17} className="text-orange-500" />
                    Story editor
                  </div>
                  <p className="mt-1 text-xs text-gray-400">
                    Add the details of your article below.
                  </p>
                </div>

                <span className="rounded-full bg-orange-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-orange-600">
                  New post
                </span>
              </div>

              {/* Notifications */}
              <AnimatePresence>
                {serverError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0 }}
                    role="alert"
                    className="mb-6 flex items-start gap-3 overflow-hidden rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600"
                  >
                    <AlertCircle size={19} className="mt-0.5 shrink-0" />
                    {serverError}
                  </motion.div>
                )}

                {successMessage && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    role="status"
                    className="mb-6 flex items-center gap-3 overflow-hidden rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700"
                  >
                    <CheckCircle2 size={19} />
                    {successMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Blog title */}
              <div className="mb-8">
                <label
                  htmlFor="title"
                  className="mb-3 block text-sm font-bold text-gray-800"
                >
                  Blog title <span className="text-orange-500">*</span>
                </label>

                <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  maxLength={255}
                  placeholder="Give your story a powerful title..."
                  aria-invalid={Boolean(errors.title)}
                  className={`w-full rounded-2xl border bg-[#fafafa] px-5 py-4 text-sm font-medium text-gray-900 outline-none transition duration-300 placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 ${
                    errors.title
                      ? "border-red-400 focus:border-red-400"
                      : "border-gray-200 focus:border-orange-400"
                  }`}
                />

                <div className="mt-2 flex justify-between gap-3">
                  {errors.title ? (
                    <p className="text-xs text-red-500">{errors.title}</p>
                  ) : (
                    <p className="text-xs text-gray-400">
                      Make it clear, interesting, and memorable.
                    </p>
                  )}

                  <span className="shrink-0 text-xs text-gray-400">
                    {formData.title.length}/255
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <label
                    htmlFor="description"
                    className="text-sm font-bold text-gray-800"
                  >
                    Your story <span className="text-orange-500">*</span>
                  </label>

                  <span className="text-xs text-gray-400">
                    {wordCount} words
                  </span>
                </div>

                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={10}
                  placeholder="Start writing your story here...

Share your ideas, explain your experience, and give readers something valuable to remember."
                  aria-invalid={Boolean(errors.description)}
                  className={`w-full resize-y rounded-2xl border bg-[#fafafa] px-5 py-4 text-sm leading-8 text-gray-700 outline-none transition duration-300 placeholder:text-gray-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 ${
                    errors.description
                      ? "border-red-400 focus:border-red-400"
                      : "border-gray-200 focus:border-orange-400"
                  }`}
                />

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  {errors.description ? (
                    <p className="text-xs text-red-500">
                      {errors.description}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-400">
                      Minimum 20 characters.
                    </p>
                  )}

                  <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                    <Clock3 size={13} />
                    {readingTime} min read
                  </span>
                </div>
              </div>

              {/* Image upload */}
              <div className="mb-8">
                <label className="mb-3 block text-sm font-bold text-gray-800">
                  Featured image <span className="text-orange-500">*</span>
                </label>

                <input
                  ref={fileInputRef}
                  id="blog-image"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageChange}
                  className="hidden"
                />

                <AnimatePresence mode="wait">
                  {!preview ? (
                    <motion.label
                      key="upload"
                      htmlFor="blog-image"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.01 }}
                      className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-200 bg-[#fafafa] px-5 py-12 text-center transition duration-300 hover:border-orange-400 hover:bg-orange-50/40"
                    >
                      <motion.div
                        whileHover={shouldReduceMotion ? {} : { y: -5, rotate: 8 }}
                        className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-500 shadow-sm transition group-hover:bg-orange-500 group-hover:text-white"
                      >
                        <ImagePlus size={29} />
                      </motion.div>

                      <p className="text-sm font-bold text-gray-800">
                        Click to upload your image
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        PNG, JPG, WEBP or GIF · Maximum 5MB
                      </p>

                      <span className="mt-5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-orange-600 shadow-sm transition group-hover:bg-orange-500 group-hover:text-white">
                        Choose image
                      </span>
                    </motion.label>
                  ) : (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, scale: 0.96, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="group relative overflow-hidden rounded-2xl bg-gray-100"
                    >
                      <img
                        src={preview}
                        alt="Selected blog cover preview"
                        className="h-56 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-72"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                        <div className="min-w-0 text-white">
                          <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                            Featured cover
                          </p>
                          <p className="mt-1 truncate text-sm font-bold">
                            {image?.name}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={removeImage}
                          aria-label="Remove selected image"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition hover:rotate-90 hover:bg-red-500 hover:text-white"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {errors.image && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.image}
                  </p>
                )}
              </div>

              {/* Publish date */}
              <div className="mb-9">
                <label
                  htmlFor="publishDate"
                  className="mb-3 block text-sm font-bold text-gray-800"
                >
                  Publish date <span className="text-orange-500">*</span>
                </label>

                <div className="relative">
                  <CalendarDays
                    size={18}
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-orange-500"
                  />

                  <input
                    id="publishDate"
                    type="date"
                    name="publishDate"
                    value={formData.publishDate}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.publishDate)}
                    className={`w-full rounded-2xl border bg-[#fafafa] py-4 pl-12 pr-4 text-sm text-gray-700 outline-none transition focus:bg-white focus:ring-4 focus:ring-orange-500/10 ${
                      errors.publishDate
                        ? "border-red-400"
                        : "border-gray-200 focus:border-orange-400"
                    }`}
                  />
                </div>

                {errors.publishDate && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.publishDate}
                  </p>
                )}
              </div>

              {/* Form actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-7 sm:flex-row sm:justify-end">
                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-full border border-gray-200 px-7 py-4 text-sm font-bold text-gray-600 transition hover:border-gray-400 hover:bg-gray-50"
                >
                  Cancel
                </Link>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={
                    shouldReduceMotion || loading ? {} : { y: -3, scale: 1.02 }
                  }
                  whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#171717] px-8 py-4 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] transition hover:bg-orange-500 hover:shadow-orange-500/25 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Publishing story...
                    </>
                  ) : (
                    <>
                      Publish your story
                      <Send size={16} />
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.section>

          {/* Live preview sidebar */}
          <motion.aside
            {...animation}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:sticky lg:top-28"
          >
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-gray-700">
              <Eye size={17} className="text-orange-500" />
              Live preview
            </div>

            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -6, rotateX: 2, rotateY: -2 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              style={{ transformStyle: "preserve-3d" }}
              className="overflow-hidden rounded-[26px] border border-white bg-white shadow-[0_25px_70px_-30px_rgba(0,0,0,0.25)]"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-orange-100 via-amber-50 to-gray-100">
                {preview ? (
                  <img
                    src={preview}
                    alt="Live blog cover preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center text-orange-300">
                    <BookOpen size={42} strokeWidth={1.2} />
                    <p className="mt-3 text-xs font-semibold text-orange-400">
                      Your cover image appears here
                    </p>
                  </div>
                )}

                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-sm backdrop-blur">
                  BlogSphere
                </div>
              </div>

              <div className="p-5">
                <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-orange-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  General
                </div>

                <h3 className="line-clamp-3 text-xl font-black leading-snug tracking-tight text-gray-900">
                  {formData.title.trim() || "Your amazing story title goes here"}
                </h3>

                <p className="mt-3 line-clamp-4 text-sm leading-6 text-gray-500">
                  {formData.description.trim() ||
                    "Your story preview will appear here as you write. Add something meaningful for your readers."}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <CalendarDays size={14} />
                    {formData.publishDate || "Publish date"}
                  </div>

                  <div className="flex items-center gap-1 text-xs font-semibold text-gray-500">
                    <Clock3 size={13} />
                    {readingTime} min read
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-[#fafafa] px-4 py-3">
                  <span className="text-xs font-bold text-gray-600">
                    Preview article
                  </span>
                  <ArrowRight size={16} className="text-orange-500" />
                </div>
              </div>
            </motion.div>

            {/* Writing tips */}
            <div className="mt-5 rounded-2xl border border-orange-100 bg-orange-50/70 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-orange-700">
                <Sparkles size={16} />
                Writing tip
              </div>

              <p className="mt-2 text-xs leading-6 text-orange-800/70">
                A great story starts with a clear title, useful information,
                and a cover image that makes readers curious.
              </p>
            </div>
          </motion.aside>
        </div>

        {/* Bottom note */}
        <motion.div
          {...animation}
          className="mt-10 flex flex-col items-center justify-center gap-2 text-center"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
            <Sparkles size={13} className="text-orange-400" />
            Made for storytellers
          </div>
          <p className="text-xs text-gray-400">
            Every great idea deserves to be shared.
          </p>
        </motion.div>
      </div>
    </main>
  );
};

export default CreateBlog;
