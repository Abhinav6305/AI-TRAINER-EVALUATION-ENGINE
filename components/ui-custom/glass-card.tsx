"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "strong" | "subtle" | "dark";
  hover?: boolean;
  glow?: "violet" | "cyan" | "none";
}

export function GlassCard({
  children,
  className,
  variant = "default",
  hover = true,
  glow = "none",
  ...props
}: GlassCardProps) {
  const variants = {
    default: "glass",
    strong: "glass-strong",
    subtle: "glass-subtle",
    dark: "glass-dark",
  };

  const glowStyles = {
    violet: "glow-violet",
    cyan: "glow-cyan",
    none: "",
  };

  return (
    <motion.div
      className={cn(
        "rounded-2xl",
        variants[variant],
        hover && "transition-all duration-300 hover:scale-[1.01] hover:shadow-xl",
        glowStyles[glow],
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
