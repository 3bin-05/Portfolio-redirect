import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const REDIRECT_URL = "https://ebin-reji.vercel.app";
const COUNTDOWN_SECONDS = 10;

const Index = () => {
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (countdown <= 0) {
      setIsRedirecting(true);
      const timeout = setTimeout(() => {
        window.location.href = REDIRECT_URL;
      }, 800);
      return () => clearTimeout(timeout);
    }

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  return (
    <motion.div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6"
      animate={{ opacity: isRedirecting ? 0 : 1, scale: isRedirecting ? 1.05 : 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--gradient-bg)" }}
      />

      {/* Floating orbs */}
      <motion.div
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        animate={{ x: [0, 30, -20, 0], y: [0, -40, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ top: "15%", left: "20%" }}
      />
      <motion.div
        className="pointer-events-none absolute h-56 w-56 rounded-full bg-accent/10 blur-3xl"
        animate={{ x: [0, -30, 20, 0], y: [0, 30, -20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        style={{ bottom: "20%", right: "15%" }}
      />

      {/* Main content */}
      <motion.div
        className="relative z-10 flex max-w-lg flex-col items-center text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Emoji badge */}
        <motion.div
          className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-border bg-card text-3xl shadow-lg"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          🚀
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
          style={{ fontFamily: "var(--font-heading)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          My Portfolio Has Moved
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="mb-2 text-lg leading-relaxed text-muted-foreground sm:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
        >
          Hey! I've upgraded my portfolio to a new domain with better projects, design, and experience.
        </motion.p>

        <motion.p
          className="mb-10 text-sm text-muted-foreground/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          Click below to visit the new site.
        </motion.p>

        {/* CTA Button */}
        <motion.a
          href={REDIRECT_URL}
          className="group relative mb-6 inline-flex items-center gap-2 rounded-xl px-8 py-4 text-lg font-semibold text-primary-foreground shadow-xl transition-all"
          style={{ background: "var(--gradient-primary)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          whileHover={{ scale: 1.05, boxShadow: "0 20px 50px -12px hsl(262 83% 68% / 0.4)" }}
          whileTap={{ scale: 0.97 }}
        >
          Visit New Portfolio
          <motion.span
            className="inline-block"
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            →
          </motion.span>
        </motion.a>

        {/* Countdown */}
        <motion.div
          className="mb-4 flex items-center gap-2 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="relative h-1.5 w-32 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-primary"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: COUNTDOWN_SECONDS, ease: "linear" }}
            />
          </div>
          <span className="tabular-nums">
            Redirecting in {countdown}s
          </span>
        </motion.div>

        {/* Fallback link */}
        <motion.p
          className="text-xs text-muted-foreground/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          Or go directly:{" "}
          <a
            href={REDIRECT_URL}
            className="text-primary underline underline-offset-2 transition-colors hover:text-accent"
          >
            ebin-reji.vercel.app
          </a>
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

export default Index;
