
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  PenSquare,
  Users,
  Heart,
  Target,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
  Globe2,
  Feather,
  Quote,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  const features = [
    {
      icon: BookOpen,
      number: "01",
      title: "Discover Stories",
      description:
        "Explore interesting articles, fresh ideas, and unique perspectives across different topics.",
      color: "from-orange-400 to-amber-500",
    },
    {
      icon: PenSquare,
      number: "02",
      title: "Share Your Ideas",
      description:
        "Turn your thoughts into meaningful blog posts and share your knowledge with the world.",
      color: "from-rose-400 to-orange-500",
    },
    {
      icon: Users,
      number: "03",
      title: "Build Connections",
      description:
        "Discover new viewpoints, learn from others, and become part of a creative community.",
      color: "from-amber-400 to-yellow-500",
    },
  ];

  const values = [
    {
      icon: Lightbulb,
      title: "Creativity",
      description:
        "We encourage original thinking and give every idea room to grow.",
    },
    {
      icon: Globe2,
      title: "Community",
      description:
        "We believe meaningful stories can bring different perspectives together.",
    },
    {
      icon: Feather,
      title: "Expression",
      description:
        "Everyone deserves a platform to express their thoughts and experiences.",
    },
  ];

  const reveal = {
    hidden: {
      opacity: 0,
      y: 45,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: "easeOut",
      },
    },
  };

  const fadeUp = shouldReduceMotion
    ? {}
    : {
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.7, ease: "easeOut" },
        },
      };

  const floating = shouldReduceMotion
    ? {}
    : {
        y: [0, -15, 0],
        rotate: [0, 3, 0],
      };

  return (
    <main className="overflow-hidden bg-[#faf9f6] text-gray-900">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-[#101010] px-5 pb-24 pt-28 text-white sm:px-8 sm:pb-32 sm:pt-36 lg:pb-40">

        {/* Background gradients */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: [0, 50, 0],
                    y: [0, -30, 0],
                    scale: [1, 1.2, 1],
                  }
            }
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-orange-500/20 blur-[120px]"
          />

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: [0, -40, 0],
                    y: [0, 40, 0],
                  }
            }
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[120px]"
          />

          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "55px 55px",
            }}
          />
        </div>

        {/* Floating decorative elements */}
        <motion.div
          animate={floating}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[12%] top-32 hidden h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-orange-400 shadow-2xl backdrop-blur-xl lg:flex"
        >
          <BookOpen size={28} />
        </motion.div>

        <motion.div
          animate={
            shouldReduceMotion
              ? {}
              : {
                  y: [0, 15, 0],
                  rotate: [0, -8, 0],
                }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-32 left-[12%] hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-amber-300 shadow-2xl backdrop-blur-xl lg:flex"
        >
          <Sparkles size={25} />
        </motion.div>

        <motion.div
          variants={reveal}
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          className="relative mx-auto max-w-5xl text-center"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-500/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-orange-300">
            <Sparkles size={15} />
            Discover BlogSphere
          </div>

          <h1 className="text-4xl font-black leading-[1.12] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            Every Story
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-orange-300 to-amber-200 bg-clip-text text-transparent">
              Deserves a Voice.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg sm:leading-9">
            A space where ideas become stories, creativity finds its voice,
            and meaningful perspectives connect people around the world.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <motion.div
              whileHover={shouldReduceMotion ? {} : { scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link
                to="/create"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-4 text-sm font-bold text-white shadow-[0_12px_35px_rgba(249,115,22,0.25)] transition hover:shadow-[0_15px_45px_rgba(249,115,22,0.4)] sm:w-auto"
              >
                Start Writing
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>

            <motion.div
              whileHover={shouldReduceMotion ? {} : { y: -4 }}
              whileTap={{ scale: 0.96 }}
            >
              <Link
                to="/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-8 py-4 text-sm font-semibold text-gray-200 backdrop-blur-lg transition hover:border-orange-400/40 hover:bg-white/10 sm:w-auto"
              >
                Explore Stories
                <ArrowRight size={18} />
              </Link>
            </motion.div>

          </div>

          <div className="mx-auto mt-16 h-px max-w-3xl bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs font-medium uppercase tracking-[0.16em] text-gray-500">
            <span className="flex items-center gap-2">
              <BookOpen size={15} className="text-orange-400" />
              Stories
            </span>
            <span className="flex items-center gap-2">
              <Lightbulb size={15} className="text-orange-400" />
              Ideas
            </span>
            <span className="flex items-center gap-2">
              <Users size={15} className="text-orange-400" />
              Community
            </span>
          </div>
        </motion.div>
      </section>

      {/* OUR STORY */}
      <section className="relative px-5 py-20 sm:px-8 sm:py-28">

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">

          <motion.div
            variants={fadeUp}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
              <span className="h-px w-8 bg-orange-500" />
              Our Story
            </span>

            <h2 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              A place where ideas
              <span className="text-orange-500"> come to life.</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-600">
              BlogSphere was created with a simple idea: make sharing
              knowledge and expressing creativity easier. We believe
              everyone has a story worth telling.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              Whether you enjoy writing, learning something new, or
              discovering fresh perspectives, BlogSphere gives you a space
              to explore and share meaningful content.
            </p>

            <div className="mt-9 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <Heart size={23} />
              </div>
              <div>
                <p className="font-bold text-gray-900">
                  Every perspective matters.
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Every voice has something to offer.
                </p>
              </div>
            </div>
          </motion.div>

          {/* 3D Story Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 50, rotateY: 12 }}
            whileInView={
              shouldReduceMotion
                ? {}
                : { opacity: 1, x: 0, rotateY: 0 }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              whileHover={
                shouldReduceMotion
                  ? {}
                  : {
                      rotateX: 3,
                      rotateY: -5,
                      y: -8,
                    }
              }
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative rounded-[2rem] border border-orange-100 bg-white p-7 shadow-[0_25px_70px_rgba(0,0,0,0.09)] sm:p-10"
            >

              <div className="absolute -right-5 -top-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-xl shadow-orange-500/25">
                <Sparkles size={28} />
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <BookOpen size={33} />
              </div>

              <div className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
                The BlogSphere Vision
              </div>

              <h3 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
                Your Stories
                <br />
                <span className="text-orange-500">Matter.</span>
              </h3>

              <p className="mt-5 leading-8 text-gray-600">
                Great ideas can inspire people, start conversations, and
                create meaningful change. Every post is an opportunity to
                share something valuable.
              </p>

              <div className="mt-9 flex items-center justify-between border-t border-gray-100 pt-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                  Ideas worth sharing
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white">
                  <ArrowUpRight size={19} />
                </div>
              </div>

            </motion.div>

            <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full rounded-[2rem] bg-orange-200/70" />
          </motion.div>

        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28">

        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-orange-100/60 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">

          <motion.div
            variants={fadeUp}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-2xl text-center"
          >
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
              What We Offer
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Everything You Need
              <span className="block text-orange-500">to Share Your Story.</span>
            </h2>

            <p className="mt-5 leading-8 text-gray-500">
              A simple and creative platform designed to help you create,
              explore, and share your ideas.
            </p>
          </motion.div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.number}
                  variants={fadeUp}
                  initial={shouldReduceMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    delay: shouldReduceMotion ? 0 : index * 0.13,
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -12,
                          rotateX: 3,
                          rotateY: -3,
                        }
                  }
                  style={{ transformStyle: "preserve-3d" }}
                  className="group relative rounded-[2rem] border border-gray-100 bg-[#faf9f6] p-8 shadow-sm transition-shadow duration-500 hover:border-orange-200 hover:shadow-[0_25px_60px_rgba(249,115,22,0.12)] sm:p-9"
                >

                  <div className="flex items-center justify-between">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}>
                      <Icon size={29} />
                    </div>

                    <span className="text-sm font-bold tracking-widest text-gray-300">
                      {feature.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-extrabold tracking-tight text-gray-900">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {feature.description}
                  </p>

                  <div className="mt-8 h-1 w-12 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-24" />

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="px-5 py-20 sm:px-8 sm:py-28">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            <motion.div
              variants={fadeUp}
              initial={shouldReduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true }}
            >
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-600">
                What We Believe
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Built on ideas.
                <span className="block text-orange-500">
                  Driven by creativity.
                </span>
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-gray-600">
                We believe that great platforms start with great values.
                These principles guide the experience we want to create
                for every reader and writer.
              </p>

              <div className="mt-8 space-y-6">

                {values.map((value, index) => {
                  const Icon = value.icon;

                  return (
                    <motion.div
                      key={value.title}
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, x: -25 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.12 }}
                      className="flex items-start gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                        <Icon size={23} />
                      </div>

                      <div>
                        <h3 className="font-bold text-gray-900">
                          {value.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-gray-500">
                          {value.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}

              </div>
            </motion.div>

            {/* Quote Card */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.9, rotate: 3 }
              }
              whileInView={
                shouldReduceMotion
                  ? {}
                  : { opacity: 1, scale: 1, rotate: 0 }
              }
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={shouldReduceMotion ? {} : { y: -8, rotate: -2 }}
              className="relative overflow-hidden rounded-[2rem] bg-[#111111] p-8 text-white shadow-2xl sm:p-12"
            >

              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/20 blur-[80px]" />

              <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-orange-400 via-amber-300 to-orange-600" />

              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                  <Quote size={29} />
                </div>

                <h3 className="mt-10 text-3xl font-black leading-tight sm:text-4xl">
                  A single story can
                  <span className="text-orange-400"> inspire a thousand ideas.</span>
                </h3>

                <p className="mt-7 max-w-md text-sm leading-8 text-gray-400">
                  Share what you know. Write what you believe. Discover
                  something new. Your next story could be the beginning
                  of something meaningful.
                </p>

                <div className="mt-10 flex items-center gap-3">
                  <div className="h-1 w-12 rounded-full bg-orange-500" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">
                    The BlogSphere Philosophy
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="px-5 py-10 sm:px-8 sm:py-16">

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-gray-900 via-[#171717] to-gray-950 px-7 py-16 text-center text-white shadow-2xl sm:px-16 sm:py-20"
        >

          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-orange-500/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-amber-500/10 blur-[90px]" />

          <div className="relative">
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : { rotate: [0, 8, -8, 0] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg shadow-orange-500/30"
            >
              <Target size={32} />
            </motion.div>

            <span className="mt-7 block text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
              Our Mission
            </span>

            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              Give Every Story
              <span className="block text-orange-400">a Place to Shine.</span>
            </h2>

            <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-400 sm:text-lg">
              Our mission is to create a welcoming space where people can
              express their thoughts, exchange knowledge, and inspire
              others through the power of writing.
            </p>
          </div>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 pb-24 pt-20 sm:px-8 sm:pb-32">

        <motion.div
          variants={fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-4xl text-center"
        >

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, -8, 0],
                    rotate: [0, 5, 0],
                  }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 shadow-lg shadow-orange-500/10"
          >
            <Heart size={30} />
          </motion.div>

          <h2 className="mt-8 text-3xl font-black tracking-tight sm:text-5xl">
            Be Part of the
            <span className="text-orange-500"> Story.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-gray-500">
            Have something to say? Start creating, share your perspective,
            and publish your first story with BlogSphere.
          </p>

          <motion.div
            whileHover={shouldReduceMotion ? {} : { scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.96 }}
            className="mt-9 inline-block"
          >
            <Link
              to="/create"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-4 text-sm font-bold text-white shadow-[0_12px_35px_rgba(249,115,22,0.25)] transition hover:shadow-[0_15px_45px_rgba(249,115,22,0.4)]"
            >
              Create Your First Blog
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

        </motion.div>
      </section>

    </main>
  );
};

export default About;
