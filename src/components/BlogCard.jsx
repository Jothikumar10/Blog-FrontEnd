
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

// Import production image URL helper
import { getImageUrl } from "../api/axios";

const BlogCard = ({ blog }) => {
  const shouldReduceMotion = useReducedMotion();

  // ------------------------------------
  // IMAGE URL
  // ------------------------------------

  const imageUrl = getImageUrl(blog.image);

  const formattedDate = blog.publish_date || blog.publishDate;

  // ------------------------------------
  // READING TIME
  // ------------------------------------

  const wordCount = blog.description
    ? blog.description.trim().split(/\s+/).filter(Boolean).length
    : 0;

  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={
        shouldReduceMotion
          ? {}
          : {
              y: -9,
              rotateX: 2,
              rotateY: -2,
              scale: 1.015,
            }
      }
      style={{ transformStyle: "preserve-3d" }}
      className="group relative h-full overflow-hidden rounded-[26px] border border-gray-100/80 bg-white shadow-[0_10px_35px_-20px_rgba(0,0,0,0.18)] transition-shadow duration-500 hover:shadow-[0_28px_65px_-25px_rgba(249,115,22,0.25)]"
    >
      {/* Top orange accent */}
      <div className="absolute left-0 right-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-orange-400 via-orange-500 to-amber-300 transition-transform duration-500 group-hover:scale-x-100" />

      {/* Image */}
      <Link
        to={`/blog/${blog.id}`}
        aria-label={`Read ${blog.title}`}
        className="relative block overflow-hidden"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-orange-50 to-gray-100">

          {imageUrl ? (
            <motion.img
              src={imageUrl}
              alt={blog.title || "Blog cover"}
              loading="lazy"
              whileHover={
                shouldReduceMotion ? {} : { scale: 1.09 }
              }
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full w-full object-cover"
              onError={(e) => {
                console.error(
                  "Image failed to load:",
                  imageUrl
                );

                e.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-orange-300">
              <Sparkles size={35} strokeWidth={1.2} />

              <span className="mt-3 text-xs font-semibold text-gray-400">
                No image available
              </span>
            </div>
          )}

          {/* Image gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/5 opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Category badge */}
          <div className="absolute left-4 top-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/85 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-orange-600 shadow-lg backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              {blog.category || "General"}
            </span>
          </div>

          {/* Floating arrow */}
          <motion.div
            initial={false}
            animate={shouldReduceMotion ? {} : { opacity: 1 }}
            className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full border border-white/30 bg-white/90 text-gray-900 opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <ArrowUpRight size={20} />
          </motion.div>
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-col p-5 sm:p-6">

        {/* Date and reading time */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400">
            <CalendarDays size={14} className="text-orange-400" />
            {formattedDate || "Recently published"}
          </span>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-400">
            <Clock3 size={14} />
            {readingTime} min read
          </span>
        </div>

        {/* Title */}
        <Link to={`/blog/${blog.id}`}>
          <h2 className="line-clamp-2 min-h-[3.5rem] text-xl font-extrabold leading-snug tracking-tight text-[#171717] transition-colors duration-300 group-hover:text-orange-500 sm:text-[21px]">
            {blog.title}
          </h2>
        </Link>

        {/* Description */}
        <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-7 text-gray-500">
          {blog.description ||
            "Discover this interesting story on BlogSphere."}
        </p>

        {/* Bottom section */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">

          {/* Author */}
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-sm font-black text-white shadow-md shadow-orange-500/20">
              {(blog.author || "Admin")
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                Written by
              </p>

              <p className="truncate text-sm font-bold text-gray-800">
                {blog.author || "Admin"}
              </p>
            </div>
          </div>

          {/* Read more */}
          <Link
            to={`/blog/${blog.id}`}
            className="group/read inline-flex shrink-0 items-center gap-2 rounded-full bg-[#171717] px-4 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:bg-orange-500 hover:shadow-lg hover:shadow-orange-500/20"
          >
            Read story

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover/read:translate-x-0.5 group-hover/read:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>

      {/* Bottom decorative glow */}
      <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-orange-400/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
    </motion.article>
  );
};

export default BlogCard;
