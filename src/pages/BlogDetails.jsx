
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  User,
  Edit3,
  Trash2,
  Tag,
  BookOpen,
  Sparkles,
  AlertCircle,
} from "lucide-react";

import DeleteModal from "../components/DeleteModal";

import {
  getBlogById,
  deleteBlog,
} from "../api/blogService";

// Import production image URL helper
import { getImageUrl } from "../api/axios";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  // Fetch blog details
  useEffect(() => {
    let active = true;

    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getBlogById(id);

        if (!active) return;

        if (response.success && response.blog) {
          setBlog(response.blog);
        } else {
          setError(response.message || "Blog not found.");
        }
      } catch (error) {
        if (!active) return;

        console.error("Fetch blog error:", error);

        setError(
          error.response?.data?.message ||
            "Unable to load blog details. Please try again."
        );
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchBlog();

    return () => {
      active = false;
    };
  }, [id]);

  // Delete blog
  const handleDelete = async () => {
    try {
      setDeleting(true);

      const response = await deleteBlog(id);

      if (response.success) {
        setShowDeleteModal(false);
        navigate("/", { replace: true });
      } else {
        alert(response.message || "Failed to delete blog.");
      }
    } catch (error) {
      console.error("Delete blog error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete blog. Please try again."
      );
    } finally {
      setDeleting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <main className="min-h-screen bg-[#faf9f6] px-5 py-20">
        <div className="mx-auto max-w-4xl animate-pulse">
          <div className="mb-10 h-5 w-32 rounded-full bg-gray-200" />
          <div className="h-5 w-28 rounded-full bg-orange-100" />
          <div className="mt-7 h-12 max-w-2xl rounded-xl bg-gray-200" />
          <div className="mt-4 h-12 max-w-xl rounded-xl bg-gray-200" />

          <div className="mt-8 flex gap-5">
            <div className="h-4 w-24 rounded bg-gray-200" />
            <div className="h-4 w-28 rounded bg-gray-200" />
          </div>

          <div className="mt-12 h-[260px] rounded-3xl bg-gray-200 sm:h-[430px]" />

          <div className="mt-12 space-y-4">
            <div className="h-5 w-full rounded bg-gray-200" />
            <div className="h-5 w-full rounded bg-gray-200" />
            <div className="h-5 w-4/5 rounded bg-gray-200" />
          </div>
        </div>
      </main>
    );
  }

  // Error state
  if (error || !blog) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-[#faf9f6] px-5 py-20">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg rounded-[2rem] border border-gray-100 bg-white p-8 text-center shadow-xl sm:p-12"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <AlertCircle size={32} />
          </div>

          <h1 className="mt-7 text-2xl font-extrabold text-gray-900">
            Blog Not Found
          </h1>

          <p className="mt-4 text-sm leading-7 text-gray-500">
            {error || "The blog you are looking for does not exist."}
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </motion.div>
      </main>
    );
  }

  // ------------------------------------
  // PRODUCTION IMAGE URL
  // ------------------------------------

  const imageUrl = getImageUrl(blog.image);

  // Publish date
  const publishDate = blog.publish_date || blog.publishDate;

  const formattedDate = publishDate
    ? new Date(
        String(publishDate).slice(0, 10) + "T00:00:00"
      ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date unavailable";

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf9f6] text-gray-900">

      {/* TOP DECORATIVE BACKGROUND */}
      <div className="pointer-events-none absolute left-0 right-0 top-20 -z-0 h-96 overflow-hidden">
        <div className="absolute -right-40 -top-20 h-96 w-96 rounded-full bg-orange-100/60 blur-[100px]" />
        <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-amber-100/50 blur-[100px]" />
      </div>

      <article className="relative mx-auto max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14">

        {/* BACK NAVIGATION */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white/80 px-5 py-3 text-sm font-semibold text-gray-600 shadow-sm backdrop-blur-md transition hover:border-orange-200 hover:text-orange-600"
          >
            <ArrowLeft
              size={17}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Stories
          </Link>
        </motion.div>

        {/* ARTICLE HEADER */}
        <motion.header
          variants={fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          className="mx-auto mt-12 max-w-4xl"
        >
          {/* Category */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-600">
              <Tag size={14} />
              {blog.category || "General"}
            </span>

            <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
              <Sparkles size={14} className="text-orange-400" />
              Featured Story
            </span>
          </div>

          {/* Title */}
          <h1 className="mt-7 break-words text-3xl font-black leading-[1.15] tracking-tight text-gray-950 sm:text-5xl md:text-6xl lg:text-7xl">
            {blog.title}
          </h1>

          {/* Description intro */}
          <p className="mt-7 max-w-3xl text-base leading-8 text-gray-500 sm:text-lg sm:leading-9">
            {blog.description?.slice(0, 180)}
            {blog.description?.length > 180 ? "..." : ""}
          </p>

          {/* Metadata */}
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5 border-y border-gray-200 py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <User size={19} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Written by
                </p>
                <p className="mt-1 text-sm font-bold text-gray-800">
                  {blog.author || "Admin"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <CalendarDays size={19} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Published on
                </p>
                <p className="mt-1 text-sm font-bold text-gray-800">
                  {formattedDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <BookOpen size={19} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  Reading
                </p>
                <p className="mt-1 text-sm font-bold text-gray-800">
                  {Math.max(
                    1,
                    Math.ceil(
                      (blog.description || "")
                        .trim()
                        .split(/\s+/)
                        .filter(Boolean).length / 200
                    )
                  )}{" "}
                  min read
                </p>
              </div>
            </div>
          </div>
        </motion.header>

        {/* FEATURED IMAGE */}
        {imageUrl && (
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 45, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: "easeOut",
            }}
            className="mt-10 sm:mt-14"
            style={{ perspective: "1400px" }}
          >
            <motion.div
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      rotateX: 1.5,
                      rotateY: -1.5,
                      scale: 1.01,
                    }
              }
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
              }}
              className="group relative overflow-hidden rounded-[1.5rem] bg-gray-200 shadow-[0_30px_80px_rgba(0,0,0,0.13)] sm:rounded-[2rem]"
            >
              <img
                src={imageUrl}
                alt={blog.title || "Blog image"}
                className="h-[260px] w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04] sm:h-[400px] md:h-[520px] lg:h-[600px]"
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.style.display = "none";
                }}
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70" />

              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xl sm:bottom-8 sm:left-8">
                <BookOpen size={14} />
                BlogSphere Stories
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ARTICLE CONTENT */}
        <motion.section
          variants={fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mx-auto max-w-3xl py-12 sm:py-16"
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="h-8 w-1 rounded-full bg-orange-500" />
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
              About This Story
            </h2>
          </div>

          <div className="whitespace-pre-wrap break-words text-base leading-8 text-gray-600 sm:text-lg sm:leading-10">
            {blog.description}
          </div>

          {/* Article closing */}
          <div className="mt-12 rounded-2xl border border-orange-100 bg-orange-50/70 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white">
                <Sparkles size={22} />
              </div>

              <div>
                <h3 className="font-bold text-gray-900">
                  Thank you for reading!
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  Every story has the power to inspire a new idea.
                  Keep exploring and discovering more stories on BlogSphere.
                </p>

                <Link
                  to="/"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700"
                >
                  Explore more stories
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </motion.section>

        {/* ARTICLE ACTIONS */}
        <motion.section
          variants={fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-gray-200 pt-8"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-600"
            >
              <ArrowLeft
                size={17}
                className="transition-transform group-hover:-translate-x-1"
              />
              All Stories
            </Link>

            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.div
                whileHover={shouldReduceMotion ? {} : { y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to={`/edit/${blog.id}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3.5 text-sm font-bold text-gray-700 shadow-sm transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                >
                  <Edit3 size={16} />
                  Edit Story
                  <ArrowUpRight size={15} />
                </Link>
              </motion.div>

              <motion.button
                type="button"
                onClick={() => setShowDeleteModal(true)}
                whileHover={shouldReduceMotion ? {} : { y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 rounded-full bg-red-50 px-6 py-3.5 text-sm font-bold text-red-600 transition hover:bg-red-100"
              >
                <Trash2 size={16} />
                Delete Story
              </motion.button>
            </div>
          </div>
        </motion.section>
      </article>

      {/* DELETE CONFIRMATION */}
      <DeleteModal
        isOpen={showDeleteModal}
        onClose={() => {
          if (!deleting) setShowDeleteModal(false);
        }}
        onConfirm={handleDelete}
        blogTitle={blog.title}
        loading={deleting}
      />
    </main>
  );
};

export default BlogDetails;
