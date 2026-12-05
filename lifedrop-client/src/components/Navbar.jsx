import { useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { AuthContext } from "../provider/AuthProvider";
import { HiOutlineUserCircle } from "react-icons/hi";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import { BiSolidDonateBlood } from "react-icons/bi";
import { CiLogout } from "react-icons/ci";
import {
  FiHome,
  FiGrid,
  FiList,
  FiSearch,
  FiHeart,
  FiInfo,
  FiHelpCircle,
  FiChevronDown,
} from "react-icons/fi";

/* ─── nav link definitions ──────────────────────────────────────────── */
const PRIMARY_LINKS = [
  { to: "/", label: "Home", icon: <FiHome />, always: true },
  { to: "/dashboard", label: "Dashboard", icon: <FiGrid />, authOnly: true },
  {
    to: "/donation-requests",
    label: "Donation Requests",
    icon: <FiList />,
    always: true,
  },
  {
    to: "/search-donors",
    label: "Search Donors",
    icon: <FiSearch />,
    always: true,
  },
  { to: "/donate", label: "Donate", icon: <FiHeart />, authOnly: true },
  { to: "/about", label: "About", icon: <FiInfo />, always: true },
];

const MORE_LINKS = [
  { to: "/faq", label: "FAQ", icon: <FiHelpCircle /> },
  { to: "/charity", label: "Charity", icon: <FiHeart /> },
  { to: "/terms-&-condition", label: "Terms & Condition", icon: <FiList /> },
];

/* ─── desktop nav link ───────────────────────────────────────────────── */
const DesktopNavLink = ({ to, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `relative text-sm font-medium transition-colors duration-200 pb-0.5 group
       ${isActive ? "text-primary font-semibold" : "text-gray-600 hover:text-primary"}`
    }
  >
    {({ isActive }) => (
      <>
        {label}
        {/* animated underline */}
        <span
          className={`absolute -bottom-0.5 left-0 h-0.5 bg-primary rounded-full transition-all duration-300
            ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
        />
      </>
    )}
  </NavLink>
);

/* ─── mobile nav link ────────────────────────────────────────────────── */
const MobileNavLink = ({ to, label, icon, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
       ${
         isActive
           ? "bg-primary/8 text-primary font-semibold"
           : "text-gray-600 hover:bg-gray-50 hover:text-primary"
       }`
    }
  >
    <span className="text-base opacity-70">{icon}</span>
    {label}
  </NavLink>
);

/* ─── main component ─────────────────────────────────────────────────── */
const Navbar = () => {
  const { user, logOut, role } = useContext(AuthContext);

  const [imgError, setImgError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  /* reset imgError when user changes */
  const handleImgError = () => setImgError(true);

  const closeMobile = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const visibleLinks = PRIMARY_LINKS.filter(
    (l) => l.always || (l.authOnly && user),
  );

  return (
    <>
      {/* ── Navbar shell ──────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-6">
          {/* ── Logo ─────────────────────────────────────────────────── */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="LifeDrop home"
          >
            {/* <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-sm
                            transition-transform duration-300 group-hover:scale-105">
              <BiSolidDonateBlood className="text-white text-base" />
            </div> */}
            <img
              className="h-7 hidden sm:block"
              src="/lifedrop.png"
              alt="LifeDrop"
            />
          </Link>

          {/* ── Desktop nav links ─────────────────────────────────────── */}
          <ul className="hidden lg:flex items-center gap-7 flex-1">
            {visibleLinks.map((l) => (
              <li key={l.to}>
                <DesktopNavLink to={l.to} label={l.label} />
              </li>
            ))}

            {/* "More" dropdown */}
            <li className="relative">
              <button
                onClick={() => setMoreOpen((v) => !v)}
                className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-primary
                           transition-colors duration-200 pb-0.5 group"
                aria-expanded={moreOpen}
              >
                More
                <FiChevronDown
                  className={`text-xs mt-0.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                />
                {/* underline */}
                <span className="absolute -bottom-0.5 left-0 h-0.5 bg-primary rounded-full w-0 group-hover:w-full transition-all duration-300" />
              </button>

              <AnimatePresence>
                {moreOpen && (
                  <>
                    {/* click-away backdrop */}
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setMoreOpen(false)}
                    />
                    <motion.ul
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      className="absolute top-full left-0 mt-3 w-52 bg-white border border-gray-100
                                 rounded-2xl shadow-lg shadow-gray-200/60 py-2 z-20 overflow-hidden"
                    >
                      {MORE_LINKS.map((l) => (
                        <li key={l.to}>
                          <NavLink
                            to={l.to}
                            onClick={() => setMoreOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors duration-150
                               ${isActive ? "text-primary bg-primary/5" : "text-gray-600 hover:text-primary hover:bg-gray-50"}`
                            }
                          >
                            <span className="text-base opacity-60">
                              {l.icon}
                            </span>
                            {l.label}
                          </NavLink>
                        </li>
                      ))}
                    </motion.ul>
                  </>
                )}
              </AnimatePresence>
            </li>
          </ul>

          {/* ── Right: auth zone ──────────────────────────────────────── */}
          <div className="flex items-center gap-3 shrink-0">
            {user ? (
              <>
                {/* Blood drop indicator — subtle brand accent */}
                <div
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full
                                bg-primary/8 border border-primary/15 text-primary text-xs font-semibold
                                select-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  {role
                    ? role.charAt(0).toUpperCase() + role.slice(1)
                    : "Member"}
                </div>

                {/* Avatar → links to dashboard */}
                <Link
                  to="/dashboard"
                  className="relative group"
                  aria-label="Go to dashboard"
                >
                  <div
                    className="w-9 h-9 rounded-full ring-2 ring-transparent group-hover:ring-primary/40
                                  transition-all duration-300 overflow-hidden"
                  >
                    {user?.photoURL && !imgError ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || "Profile"}
                        className="w-full h-full object-cover"
                        onError={handleImgError}
                      />
                    ) : (
                      <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                        <HiOutlineUserCircle className="text-primary text-xl" />
                      </div>
                    )}
                  </div>
                  {/* online dot */}
                  <span
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-400
                                   border-2 border-white"
                  />
                </Link>

                {/* Sign out — desktop only */}
                <button
                  onClick={logOut}
                  title="Sign out"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium
                             text-gray-500 hover:text-primary hover:bg-primary/8 border border-transparent
                             hover:border-primary/20 transition-all duration-200"
                >
                  <CiLogout className="text-base" />
                  <span className="hidden xl:inline">Sign Out</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="hidden sm:inline-flex px-4 py-2 rounded-xl text-sm font-semibold text-gray-600
                             hover:text-primary border border-gray-200 hover:border-primary/40
                             transition-all duration-200 bg-white hover:bg-primary/5"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="btn btn-slide btn-sm rounded-xl px-4 text-sm font-semibold"
                >
                  Join Free
                </Link>
              </div>
            )}

            {/* ── Mobile hamburger ─────────────────────────────────────── */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center
                         text-gray-600 hover:text-primary hover:bg-primary/8 border border-gray-200
                         hover:border-primary/20 transition-all duration-200"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <HiOutlineXMark className="text-xl" />
              ) : (
                <HiOutlineBars3 className="text-xl" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile drawer ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobile}
            />

            {/* drawer panel */}
            <motion.div
              className="fixed top-0 right-0 h-full w-[280px] bg-white z-50 lg:hidden
                         flex flex-col shadow-xl shadow-black/10 overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            >
              {/* drawer header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <Link
                  to="/"
                  onClick={closeMobile}
                  className="flex items-center gap-2"
                >
                  <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                    <BiSolidDonateBlood className="text-white text-sm" />
                  </div>
                  <span className="font-bold text-gray-800 text-sm">
                    Life<span className="text-primary">Drop</span>
                  </span>
                </Link>
                <button
                  onClick={closeMobile}
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-gray-500
                             hover:text-primary hover:bg-primary/8 transition-all duration-200"
                >
                  <HiOutlineXMark className="text-lg" />
                </button>
              </div>

              {/* user info strip (when logged in) */}
              {user && (
                <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-primary/20">
                    {user?.photoURL && !imgError ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName || "Profile"}
                        className="w-full h-full object-cover"
                        onError={handleImgError}
                      />
                    ) : (
                      <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                        <HiOutlineUserCircle className="text-primary text-xl" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {user.displayName || "User"}
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      {user.email}
                    </p>
                  </div>
                  <span className="ml-auto px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0 capitalize">
                    {role || "Member"}
                  </span>
                </div>
              )}

              {/* nav links */}
              <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
                {/* section label */}
                <p className="px-4 pb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                  Navigation
                </p>

                {visibleLinks.map((l) => (
                  <MobileNavLink
                    key={l.to}
                    to={l.to}
                    label={l.label}
                    icon={l.icon}
                    onClick={closeMobile}
                  />
                ))}

                {/* More section */}
                <p className="px-4 pt-4 pb-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400">
                  More
                </p>
                {MORE_LINKS.map((l) => (
                  <MobileNavLink
                    key={l.to}
                    to={l.to}
                    label={l.label}
                    icon={l.icon}
                    onClick={closeMobile}
                  />
                ))}
              </nav>

              {/* drawer footer */}
              <div className="px-4 py-4 border-t border-gray-100 flex flex-col gap-2.5">
                {user ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={closeMobile}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold
                                 bg-primary/8 text-primary hover:bg-primary hover:text-white
                                 border border-primary/20 transition-all duration-300"
                    >
                      <FiGrid className="text-sm" />
                      Go to Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logOut();
                        closeMobile();
                      }}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium
                                 text-gray-500 hover:text-primary hover:bg-primary/8 border border-gray-200
                                 hover:border-primary/20 transition-all duration-200"
                    >
                      <CiLogout className="text-base" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      onClick={closeMobile}
                      className="flex items-center justify-center py-2.5 rounded-xl text-sm font-semibold
                                 text-gray-700 border border-gray-200 hover:border-primary/40
                                 hover:text-primary hover:bg-primary/5 transition-all duration-200"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      onClick={closeMobile}
                      className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold
                                 bg-primary text-white hover:bg-white hover:text-primary hover:border-primary
                                 border border-transparent transition-all duration-300"
                    >
                      <BiSolidDonateBlood className="text-sm" />
                      Join as Donor
                    </Link>
                  </>
                )}

                {/* brand tagline */}
                <p className="text-center text-[10px] text-gray-400 mt-1">
                  Every drop saves a life{" "}
                  <span className="text-primary">♥</span>
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
