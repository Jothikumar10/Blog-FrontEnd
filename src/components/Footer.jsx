
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Mail,
  MoveUpRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const shouldReduceMotion = useReducedMotion();
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Explore",
      links: [
        { name: "Home", path: "/" },
        { name: "Latest Stories", path: "/#latest" },
        { name: "About Us", path: "/about" },
      ],
    },
    {
      title: "Create",
      links: [
        { name: "Write a Story", path: "/create" },
        { name: "Sign In", path: "/login" },
        { name: "Create Account", path: "/register" },
      ],
    },
  ];

  // Text-based social links: no social icon imports required
  const socialLinks = [
    { name: "GH", href: "https://github.com", label: "GitHub" },
    { name: "IG", href: "https://instagram.com", label: "Instagram" },
    { name: "IN", href: "https://linkedin.com", label: "LinkedIn" },
  ];

  const reveal = {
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

  return (
    <footer className="relative isolate overflow-hidden bg-[#101010] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 40, 0],
                  y: [0, -30, 0],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-32 -top-40 h-96 w-96 rounded-full bg-orange-500/15 blur-[100px]"
        />

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -35, 0],
                  y: [0, 30, 0],
                }
          }
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-amber-500/10 blur-[100px]"
        />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />

      </div>

      <div className="mx-auto max-w-7xl px-5 pb-7 pt-16 sm:px-8 sm:pt-20 lg:pt-24">

        {/* Top CTA */}
        <motion.div
          variants={reveal}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative mb-16 overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 shadow-2xl backdrop-blur-xl sm:p-10 lg:p-14"
        >

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-[80px]" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">

            <div className="max-w-2xl">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-orange-300">
                <Sparkles size={14} />
                YOUR NEXT CHAPTER STARTS HERE
              </div>

              <h2 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Have a story
                <br />

                <span className="bg-gradient-to-r from-orange-400 via-orange-300 to-amber-200 bg-clip-text text-transparent">
                  worth sharing?
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
                Turn your ideas into meaningful stories. Join BlogSphere
                and share your perspective with the world.
              </p>

            </div>

            <motion.div
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { scale: 1.06, rotate: -3 }
              }
              whileTap={{ scale: 0.96 }}
              className="shrink-0"
            >
              <Link
                to="/create"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-4 text-sm font-bold text-white shadow-[0_10px_35px_rgba(249,115,22,0.25)] transition hover:shadow-[0_15px_45px_rgba(249,115,22,0.4)]"
              >
                Start Writing

                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </motion.div>

          </div>
        </motion.div>

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">

          {/* Brand */}
          <motion.div
            variants={reveal}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-5"
          >

            <Link to="/" className="group inline-flex items-center gap-3">

              <motion.div
                whileHover={
                  shouldReduceMotion
                    ? {}
                    : { rotate: -8, scale: 1.08 }
                }
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/20"
              >
                <BookOpen size={25} strokeWidth={2.3} />
              </motion.div>

              <div>
                <h3 className="text-2xl font-extrabold tracking-tight">
                  Blog<span className="text-orange-500">Sphere</span>
                </h3>

                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-gray-500">
                  Stories that connect
                </p>
              </div>

            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
              A creative space for curious minds, passionate writers,
              and people who believe every story deserves to be heard.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">

              {socialLinks.map(({ name, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : { y: -5, rotate: -5, scale: 1.08 }
                  }
                  whileTap={{ scale: 0.92 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-xs font-bold text-gray-400 transition-colors hover:border-orange-500/40 hover:bg-orange-500/10 hover:text-orange-400"
                >
                  {name}
                </motion.a>
              ))}

            </div>

          </motion.div>

          {/* Navigation Links */}
          {footerLinks.map((group, index) => (
            <motion.div
              key={group.title}
              variants={reveal}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="lg:col-span-2"
            >

              <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-white">
                {group.title}
              </h4>

              <ul className="space-y-4">

                {group.links.map((link) => (
                  <li key={link.name}>

                    <Link
                      to={link.path}
                      className="group inline-flex items-center gap-2 text-sm text-gray-400 transition-colors duration-300 hover:text-orange-400"
                    >
                      <span>{link.name}</span>

                      <MoveUpRight
                        size={13}
                        className="opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                      />

                    </Link>

                  </li>
                ))}

              </ul>

            </motion.div>
          ))}

          {/* Contact */}
          <motion.div
            variants={reveal}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >

            <h4 className="mb-6 text-sm font-bold uppercase tracking-[0.18em]">
              Get in Touch
            </h4>

            <p className="mb-5 text-sm leading-7 text-gray-400">
              Have a question or an idea? We'd love to hear from you.
            </p>

            <a
              href="mailto:hello@blogsphere.com"
              className="group inline-flex max-w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-orange-500/10"
            >

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400">
                <Mail size={19} />
              </span>

              <span className="min-w-0">
                <span className="block text-xs text-gray-500">
                  Email us
                </span>

                <span className="block break-all text-sm font-semibold text-gray-200">
                  hello@blogsphere.com
                </span>
              </span>

            </a>

          </motion.div>

        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs leading-6 text-gray-500">
            © {currentYear} BlogSphere. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Crafted with{" "}
            <span className="text-orange-500">♥</span>
            {" "}for people who love stories.
          </p>

          <motion.button
            type="button"
            onClick={() => {
              window.scrollTo({
                top: 0,
                behavior: shouldReduceMotion ? "auto" : "smooth",
              });
            }}
            whileHover={shouldReduceMotion ? {} : { y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-gray-400 transition hover:border-orange-500/40 hover:text-orange-400"
          >
            Back to top
            <ArrowUpRight size={14} />
          </motion.button>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
