"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMotionPreference } from "./MotionProvider";
import { Seal } from "./Ornaments";

const SESSION_KEY = "luke-portfolio-intro";

export default function Loader() {
  const reducedMotion = useMotionPreference();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
    } catch {
      // Storage can be unavailable in private browsers; the intro still finishes.
    }

    const show = window.setTimeout(() => {
      setVisible(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "seen");
      } catch {
        // The short intro does not depend on storage access.
      }
    }, 0);
    const finish = window.setTimeout(() => setVisible(false), 900);

    return () => {
      clearTimeout(show);
      clearTimeout(finish);
    };
  }, []);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          aria-hidden="true"
          initial={false}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ scale: 1.25, opacity: 0, rotate: -4 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 0.35, ease: [0.3, 1.4, 0.5, 1] }}
          >
            <Seal className="loader-seal" />
          </motion.div>
          <p className="loader-text">Grinding the ink…</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
