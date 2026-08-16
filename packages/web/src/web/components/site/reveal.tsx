import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

export function Reveal({ children, delay = 0, className, y = 26 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children, tone = "brick" }: { children: ReactNode; tone?: "brick" | "cream" }) {
  return (
    <span className="inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em]">
      <span className="h-2 w-2 bg-brick" />
      <span className={tone === "brick" ? "text-sand" : "text-char/55"}>{children}</span>
    </span>
  );
}
