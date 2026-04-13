"use client";

import { motion } from "framer-motion";
import { WaitlistForm } from "./waitlist-form";

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function FooterCTA() {
  return (
    <section id="waitlist" className="relative px-6 py-32">
      {/* Subtle gradient accent */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#0099ff]/20 to-transparent" />

      <div className="mx-auto max-w-2xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl p-10 sm:p-14 text-center"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow:
              "rgba(255,255,255,0.05) 0px 1px 0px 0px inset, rgba(0,0,0,0.4) 0px 4px 24px -8px",
          }}
        >
          {/* Glow behind card */}
          <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-[#0099ff]/[0.06] to-transparent" />

          <h2 className="relative fv-heading text-2xl sm:text-3xl mb-4">
            Ready to Recover Your Lost Conversions?
          </h2>
          <p className="relative text-[#8a8f98] text-sm mb-8">
            Join the waitlist for early access.
          </p>
          <div className="relative">
            <WaitlistForm variant="footer" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
