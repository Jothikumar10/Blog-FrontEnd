
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  BookOpen,
  Clock3,
} from "lucide-react";

const floatingCards = [
  {
    className: "left-[3%] top-[15%] rotate-[-12deg]",
    category: "DESIGN",
    title: "The Art of\nCreative Thinking",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600",
    delay: 0.2,
  },
  {
    className: "right-[1%] top-[10%] rotate-[10deg]",
    category: "TECHNOLOGY",
    title: "The Future Is\nAlready Here",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
    delay: 0.4,
  },
  {
    className: "bottom-[1%] left-[10%] rotate-[8deg]",
    category: "LIFESTYLE",
    title: "Finding Beauty\nIn Everyday Life",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
    delay: 0.6,
  },
  {
    className: "bottom-[2%] right-[8%] rotate-[-8deg]",
    category: "INSPIRATION",
    title: "Ideas That\nChange Everything",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600",
    delay: 0.8,
  },
];

const particles = Array.from({ length: 18 });

const Hero = () => {
  return (
    <section className="relative isolate mx-3 mt-2 overflow-hidden rounded-[30px] bg-[#101010] text-white sm:mx-5 sm:rounded-[40px] lg:mx-8">

      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute left-1/2 top-[-30%] h-[550px] w-[550px] -translate-x-1/2 rounded-full bg-orange-600/20 blur-[130px]" />

        <div className="absolute bottom-[-20%] right-[-10%] h-[400px] w-[400px] rounded-full bg-orange-500/10 blur-[120px]" />

        <div className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "65px 65px",
          }}
        />

        {particles.map((_, index) => (
          <motion.span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-orange-300"
            style={{
              left: `${(index * 37 + 11) % 100}%`,
              top: `${(index * 53 + 7) % 100}%`,
            }}
            animate={{
              y: [0, -25, 0],
              opacity: [0.2, 0.9, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: 3 + (index % 4),
              repeat: Infinity,
              delay: index * 0.2,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-[680px] max-w-7xl flex-col items-center justify-center px-5 py-24 text-center sm:px-10 lg:min-h-[760px]">

        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 backdrop-blur-xl"
        >
          <Sparkles size={15} className="text-orange-400" />

          <span className="text-[10px] font-bold uppercase tracking-[2.5px] text-gray-300 sm:text-xs">
            A world of stories & ideas
          </span>

          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" />
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative z-20"
        >
          <h1 className="max-w-5xl text-5xl font-black leading-[1.04] tracking-[-0.06em] sm:text-7xl lg:text-[100px]">

            Stories Shape

            <span className="relative mt-2 block">
              <span className="bg-gradient-to-r from-orange-300 via-orange-500 to-orange-400 bg-clip-text text-transparent">
                The World.
              </span>

              <motion.span
                animate={{ rotate: [0, 12, -8, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-8 -top-4 hidden text-4xl text-orange-400 sm:block lg:-right-12 lg:text-6xl"
              >
                ✳
              </motion.span>
            </span>

          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            Discover fresh perspectives, inspiring ideas, and stories
            that make you think differently. Your next great read starts here.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              to="/#latest"
              className="group flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-bold text-white shadow-[0_10px_40px_rgba(249,115,22,0.25)] transition duration-300 hover:-translate-y-1 hover:bg-orange-400 hover:shadow-[0_15px_50px_rgba(249,115,22,0.4)]"
            >
              Explore Stories

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              to="/register"
              className="group flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-7 py-4 text-sm font-bold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-orange-400/50 hover:bg-white/10"
            >
              Start Writing

              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>
        </motion.div>

        {/* Floating 3D article cards */}
        <div className="relative mt-20 hidden h-[270px] w-full max-w-5xl sm:block">

          {floatingCards.map((card, index) => (
            <motion.div
              key={card.category}
              initial={{
                opacity: 0,
                y: 70,
                rotate: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                y: [0, -12, 0],
                rotate: [0, index % 2 === 0 ? 3 : -3, 0],
                scale: 1,
              }}
              transition={{
                opacity: { duration: 0.8, delay: card.delay },
                scale: { duration: 0.8, delay: card.delay },
                y: {
                  duration: 5 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: card.delay,
                },
                rotate: {
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: card.delay,
                },
              }}
              whileHover={{
                scale: 1.12,
                rotate: 0,
                zIndex: 30,
                transition: { duration: 0.3 },
              }}
              className={`absolute ${card.className} w-[180px] cursor-pointer overflow-hidden rounded-2xl border border-white/15 bg-[#202020] p-2 shadow-[0_25px_70px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:w-[205px]`}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative h-[110px] overflow-hidden rounded-xl">
                <img
                  src={card.image}
                  alt={card.title.replace("\n", " ")}
                  className="h-full w-full object-cover transition duration-700 hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                <span className="absolute bottom-2 left-3 text-[9px] font-bold tracking-[2px] text-white">
                  {card.category}
                </span>
              </div>

              <div className="px-2 pb-2 pt-3 text-left">
                <h3 className="whitespace-pre-line text-sm font-bold leading-5 text-white">
                  {card.title}
                </h3>

                <div className="mt-3 flex items-center justify-between text-[9px] text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock3 size={10} />
                    5 min read
                  </span>

                  <ArrowUpRight size={13} className="text-orange-400" />
                </div>
              </div>
            </motion.div>
          ))}

          {/* Center decorative element */}
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.08, 1],
            }}
            transition={{
              rotate: { duration: 30, repeat: Infinity, ease: "linear" },
              scale: { duration: 4, repeat: Infinity },
            }}
            className="absolute left-1/2 top-1/2 -z-0 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-orange-500/20"
          >
            <div className="h-32 w-32 rounded-full border border-orange-400/20 bg-orange-500/10 blur-sm" />
          </motion.div>

        </div>

        {/* Mobile decorative visual */}
        <div className="mt-12 grid w-full max-w-md grid-cols-2 gap-3 sm:hidden">
          {floatingCards.slice(0, 2).map((card, index) => (
            <motion.div
              key={card.category}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { delay: 0.4 + index * 0.2 },
                y: {
                  duration: 4 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-2 text-left backdrop-blur-xl"
            >
              <img
                src={card.image}
                alt={card.category}
                className="h-28 w-full rounded-xl object-cover"
              />

              <p className="mt-3 text-[9px] font-bold tracking-widest text-orange-400">
                {card.category}
              </p>

              <p className="mt-1 whitespace-pre-line text-sm font-bold text-white">
                {card.title}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom information */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-16 flex w-full max-w-5xl flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 text-[10px] font-semibold uppercase tracking-[2px] text-gray-500 sm:flex-row"
        >
          <span className="flex items-center gap-2">
            <BookOpen size={14} className="text-orange-400" />
            A space for curious minds
          </span>

          <span>Read. Create. Inspire.</span>

          <span className="text-orange-400">Welcome to BlogSphere ↗</span>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
