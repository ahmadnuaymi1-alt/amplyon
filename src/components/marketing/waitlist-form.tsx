"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

interface WaitlistFormProps {
  variant: "hero" | "footer";
}

export function WaitlistForm({ variant }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const validate = (value: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!validate(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // TODO: wire up POST /api/waitlist with Supabase
    console.log("Waitlist submission:", email);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="flex items-center justify-center gap-3"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 20 }}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10b981]/20"
        >
          <Check className="h-4 w-4 text-[#34d399]" />
        </motion.div>
        <span className="text-[#34d399] font-medium text-sm">
          You&apos;re on the list!
        </span>
      </motion.div>
    );
  }

  const isHero = variant === "hero";

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div
        className={`flex ${isHero ? "flex-col sm:flex-row gap-3" : "flex-row gap-2"}`}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder="you@example.com"
          className={`fv-input flex-1 px-4 ${
            isHero ? "py-3.5 text-[15px]" : "py-2.5 text-sm"
          }`}
        />
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`fv-btn fv-btn-primary whitespace-nowrap ${
            isHero ? "py-3.5 px-8 text-sm" : "py-2.5 px-6 text-[13px]"
          }`}
        >
          Get Early Access
        </motion.button>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[#f43f5e] text-xs mt-2 text-center"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
