import { useContext } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { AuthContext } from "../../provider/AuthProvider";
import { BiSolidDonateBlood } from "react-icons/bi";
import {
  FiArrowRight,
  FiSearch,
  FiUsers,
  FiHeart,
  FiChevronDown,
  FiShield,
} from "react-icons/fi";

/* ─── micro data ──────────────────────────────────────────────────────── */
const STATS = [
  { value: "12,480+", label: "Registered Donors", icon: <FiUsers /> },
  { value: "24,900+", label: "Lives Saved", icon: <FiHeart /> },
  { value: "64", label: "Districts", icon: <FiShield /> },
];

const BLOOD_GROUPS = ["A+", "A−", "B+", "B−", "O+", "O−", "AB+", "AB−"];

/* ─── animation variants ──────────────────────────────────────────────── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const fadeLeft = (delay = 0) => ({
  initial: { opacity: 0, x: 48 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

/* ─── component ───────────────────────────────────────────────────────── */
const HeroSection = () => {
  const { user } = useContext(AuthContext);

  return (
    <section className="relative bg-white overflow-hidden">
      {/* ── Subtle background geometry ──────────────────────────────── */}
      {/* Warm tinted panel behind the right visual column */}
      <div
        className="absolute inset-y-0 right-0 w-full lg:w-[52%] bg-gray-50"
        aria-hidden="true"
      />
      {/* Large soft radial glow — crimson, very low opacity */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full
                   bg-primary/5 blur-3xl -translate-y-1/4 translate-x-1/4 pointer-events-none"
        aria-hidden="true"
      />
      {/* Tiny accent circle top-left */}
      <div
        className="absolute -top-10 -left-10 w-56 h-56 rounded-full border border-primary/8 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -top-20 -left-20 w-80 h-80 rounded-full border border-primary/5 pointer-events-none"
        aria-hidden="true"
      />

      <div
        className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10
                      grid lg:grid-cols-2 gap-0 min-h-[calc(100vh-68px)]"
      >
        {/* ══════════════════════════════════════════════════════════
            LEFT — text content
        ══════════════════════════════════════════════════════════ */}
        <div className="flex flex-col justify-center py-16 lg:py-24 lg:pr-10 z-10">
          {/* eyebrow label */}
          <motion.div {...fadeUp(0.05)} className="mb-5">
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full
                             bg-primary/8 border border-primary/15 text-primary
                             text-xs font-semibold tracking-wide select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Bangladesh's Blood Donation Network
            </span>
          </motion.div>

          {/* headline */}
          <motion.h1
            {...fadeUp(0.15)}
            className="young-serif-regular text-4xl sm:text-5xl lg:text-[3.6rem]
                       leading-[1.15] text-gray-900 mb-5"
          >
            One Donation.{" "}
            <span className="relative inline-block">
              <span className="text-primary">Three Lives</span>
              {/* hand-drawn underline squiggle */}
              <svg
                className="absolute -bottom-1.5 left-0 w-full"
                height="6"
                viewBox="0 0 200 6"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 4 Q50 0 100 4 Q150 8 200 4"
                  stroke="#c6414c"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.5"
                />
              </svg>
            </span>
            <br />
            Saved.
          </motion.h1>

          {/* sub-headline */}
          <motion.p
            {...fadeUp(0.25)}
            className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-lg mb-9"
          >
            LifeDrop connects blood donors with patients in need — across every
            district in Bangladesh, every hour of the day. Because{" "}
            <span className="text-secondary font-medium">
              saving a life should never be complicated.
            </span>
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            {...fadeUp(0.35)}
            className="flex flex-wrap items-center gap-3 mb-10"
          >
            {!user && (
              <Link
                to="/register"
                className="inline-flex items-center gap-2 btn bg-primary hover:bg-white
                           hover:text-primary hover:border-primary text-white border-transparent
                           rounded-xl px-7 font-semibold transition-all duration-300 shadow-sm
                           shadow-primary/20 hover:shadow-none"
              >
                <BiSolidDonateBlood className="text-base" />
                Join as a Donor
              </Link>
            )}
            <Link
              to="/search-donors"
              className="inline-flex items-center gap-2 btn bg-white hover:bg-primary
                         hover:text-white hover:border-primary text-gray-700
                         border border-gray-200 rounded-xl px-6 font-semibold
                         transition-all duration-300"
            >
              <FiSearch className="text-sm" />
              Find Donors
              <FiArrowRight className="text-sm" />
            </Link>
          </motion.div>

          {/* trust strip */}
          <motion.div {...fadeUp(0.45)} className="flex flex-col gap-3">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-400">
              All blood groups covered
            </p>
            <div className="flex flex-wrap gap-2">
              {BLOOD_GROUPS.map((bg) => (
                <span
                  key={bg}
                  className="px-3 py-1 rounded-full text-xs font-bold
                             bg-gray-50 border border-gray-200 text-gray-600
                             hover:bg-primary/8 hover:border-primary/20 hover:text-primary
                             transition-colors duration-200 cursor-default select-none"
                >
                  {bg}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ══════════════════════════════════════════════════════════
            RIGHT — visual column
        ══════════════════════════════════════════════════════════ */}
        <div
          className="relative flex items-center justify-center
                        py-10 lg:py-20 lg:pl-10 z-10"
        >
          {/* main image frame */}
          <motion.div
            {...fadeLeft(0.2)}
            className="relative w-full max-w-sm lg:max-w-none"
          >
            {/* dashed ring border */}
            <div
              className="absolute -inset-4 rounded-3xl border-2 border-dashed border-primary/15
                            pointer-events-none"
            />
            {/* soft glow halo behind image */}
            <div
              className="absolute inset-0 rounded-3xl bg-primary/5 blur-xl scale-105
                            pointer-events-none"
            />

            <img
              src="/hero.jpg"
              alt="Blood donation — saving lives"
              className="relative z-10 w-full h-72 sm:h-96 lg:h-[480px] object-cover
                         rounded-3xl shadow-2xl shadow-gray-900/15"
            />

            {/* image overlay — subtle gradient at bottom for text legibility */}
            <div
              className="absolute z-10 inset-x-0 bottom-0 h-32 rounded-b-3xl
                            bg-gradient-to-t from-gray-900/30 to-transparent pointer-events-none"
            />
          </motion.div>

          {/* ── Floating stat card ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute bottom-5 left-0 sm:-left-4 lg:-left-6
                       bg-white rounded-2xl shadow-xl shadow-gray-900/10
                       border border-gray-100 px-5 py-4 z-20
                       flex items-center gap-5"
          >
            {STATS.map((s, i) => (
              <div key={s.label} className="flex items-center gap-3">
                {i > 0 && <div className="w-px h-9 bg-gray-100 shrink-0" />}
                <div
                  className="w-8 h-8 rounded-xl bg-primary/10 flex items-center
                                justify-center text-primary text-sm shrink-0"
                >
                  {s.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-gray-900 leading-tight">
                    {s.value}
                  </p>
                  <p className="text-[10px] text-gray-400 leading-tight whitespace-nowrap">
                    {s.label}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* ── Floating blood-drop badge ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute top-10 lg:top-14 -right-2 sm:right-0 lg:-right-6
                       bg-primary text-white rounded-2xl px-4 py-3.5
                       shadow-lg shadow-primary/30 z-20
                       flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <BiSolidDonateBlood className="text-lg" />
            </div>
            <div>
              <p className="text-[10px] font-semibold opacity-70 uppercase tracking-wide">
                Available 24 / 7
              </p>
              <p className="text-sm font-bold leading-tight">Emergency Ready</p>
            </div>
          </motion.div>

          {/* ── Verified badge ─────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="absolute top-1/2 -translate-y-1/2 -left-3 lg:-left-7
                       bg-white border border-gray-100 rounded-xl
                       shadow-md shadow-gray-900/8 px-3 py-2.5 z-20
                       flex items-center gap-2 hidden sm:flex"
          >
            <div
              className="w-7 h-7 rounded-lg bg-green-50 flex items-center
                            justify-center shrink-0"
            >
              <FiShield className="text-green-600 text-sm" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-800 leading-tight">
                Verified Donors
              </p>
              <p className="text-[9px] text-gray-400 leading-tight">
                100% authenticated
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────────────────── */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.0 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10
                   hidden lg:flex flex-col items-center gap-1.5"
        aria-hidden="true"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gray-400">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <FiChevronDown className="text-gray-400 text-base" />
        </motion.div>
      </motion.div> */}
    </section>
  );
};

export default HeroSection;
