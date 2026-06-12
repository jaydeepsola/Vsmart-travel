import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Plane } from "lucide-react";
import logo from "@/assets/logo.png";

export function CinematicLoader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("mtb_loader_shown")) {
      setShow(false);
      return;
    }
    const t = setTimeout(() => {
      sessionStorage.setItem("mtb_loader_shown", "1");
      setShow(false);
    }, 2800);
    return () => clearTimeout(t);
  }, []);

  // Particles - deterministic positions
  const particles = Array.from({ length: 24 }, (_, i) => ({
    left: (i * 37) % 100,
    top: (i * 53) % 100,
    delay: (i % 8) * 0.25,
    size: 2 + (i % 3),
  }));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] overflow-hidden bg-gradient-ocean"
          aria-hidden="true"
        >
          {/* Sunset glow */}
          <motion.div
            className="absolute -bottom-40 left-1/2 h-[60vh] w-[120vw] -translate-x-1/2 rounded-full bg-sunset/30 blur-3xl"
            animate={{ opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -top-32 -left-32 h-[50vh] w-[50vh] rounded-full bg-sky/25 blur-3xl"
            animate={{ opacity: [0.2, 0.45, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Drifting clouds */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={`cloud-${i}`}
              className="absolute h-24 w-72 rounded-full bg-white/10 blur-2xl"
              style={{ top: `${15 + i * 25}%` }}
              initial={{ x: "-30vw" }}
              animate={{ x: "130vw" }}
              transition={{
                duration: 12 - i * 2,
                repeat: Infinity,
                ease: "linear",
                delay: i * 1.5,
              }}
            />
          ))}

          {/* Particles */}
          {particles.map((p, i) => (
            <motion.span
              key={`p-${i}`}
              className="absolute rounded-full bg-sunset-soft/70"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                delay: p.delay,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Flying plane with trail */}
          <motion.div
            className="absolute top-[28%]"
            initial={{ x: "-20vw", y: 0, rotate: -8 }}
            animate={{ x: "120vw", y: -80, rotate: -8 }}
            transition={{ duration: 2.6, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
          >
            <div className="relative">
              <div className="absolute right-full top-1/2 h-[2px] w-[40vw] -translate-y-1/2 bg-gradient-to-l from-white/80 via-sunset-soft/40 to-transparent" />
              <Plane className="h-10 w-10 text-white drop-shadow-[0_0_18px_rgba(255,200,140,0.8)]" fill="currentColor" />
            </div>
          </motion.div>

          {/* Center stack */}
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6">
            {/* Logo with halo */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0, filter: "blur(12px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <motion.div
                className="absolute inset-0 -m-8 rounded-full bg-sunset/50 blur-2xl"
                animate={{ opacity: [0.4, 0.9, 0.4], scale: [0.9, 1.1, 0.9] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="relative h-28 w-28 overflow-hidden rounded-2xl border border-white/30 shadow-deep sm:h-32 sm:w-32"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <img src={logo} alt="" className="h-full w-full object-cover" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
                />
              </motion.div>
            </motion.div>

            {/* Brand */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="mt-7 text-center"
            >
              <p className="text-[0.7rem] uppercase tracking-[0.42em] text-sunset-soft">V-Smart Travel</p>
              <h1 className="mt-2 font-display text-2xl text-white sm:text-3xl">
                Preparing Your Journey
                <AnimatedDots />
              </h1>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-8 h-[2px] w-56 overflow-hidden rounded-full bg-white/15"
            >
              <motion.div
                className="h-full w-1/3 bg-gradient-sunset shadow-glow"
                initial={{ x: "-100%" }}
                animate={{ x: "320%" }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>

          {/* Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.5)_100%)]" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AnimatedDots() {
  return (
    <span className="inline-block w-8 text-left">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
        >
          .
        </motion.span>
      ))}
    </span>
  );
}
