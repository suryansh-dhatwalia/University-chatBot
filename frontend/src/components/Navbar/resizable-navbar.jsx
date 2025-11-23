"use client";
import { Menu, X } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import React, { useRef, useState } from "react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const Navbar = ({ children, className }) => {
  const ref = useRef(null);
  const { scrollY } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 50);
  });

  return (
    <motion.div
      ref={ref}
      className={cn("fixed inset-x-0 top-6 z-50 w-full", className)}
    >
      {React.Children.map(children, (child) =>
        React.isValidElement(child)
          ? React.cloneElement(child, { visible })
          : child
      )}
    </motion.div>
  );
};

export const NavBody = ({ children, className, visible }) => {
  return (
    <motion.div
      animate={{ width: visible ? "60%" : "70%" }}
      transition={{ type: "spring", stiffness: 200, damping: 50 }}
      style={{ minWidth: "800px" }}
      className={cn(
        "pointer-events-auto relative z-[60] mx-auto hidden w-full flex-row items-center justify-between rounded-full px-6 py-3 lg:flex",
        "bg-white/70 backdrop-blur-xl border border-[#E7D6FF] shadow-[0_8px_24px_rgba(0,0,0,0.08)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const NavItems = ({ items, className, onItemClick }) => {
  const [hovered, setHovered] = useState(null);

  return (
    <motion.div
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "hidden lg:flex lg:flex-1 lg:flex-row lg:items-center lg:justify-center lg:space-x-2 text-sm font-medium",
        className
      )}
    >
      {items.map((item, idx) => (
        <a
          key={idx}
          href={item.link}
          onMouseEnter={() => setHovered(idx)}
          onClick={onItemClick}
          className="relative px-4 py-2 text-[#6B4E72] hover:text-[#3A1F47] transition"
        >
          {hovered === idx && (
            <motion.div
              layoutId="hovered-nav-pill"
              className="absolute inset-0 rounded-full bg-[#FFE6CC]/40"
            />
          )}
          <span className="relative z-20">{item.name}</span>
        </a>
      ))}
    </motion.div>
  );
};

export const MobileNav = ({ children, className, visible }) => {
  return (
    <motion.div
      animate={{
        width: visible ? "95%" : "100%",
        borderRadius: visible ? "1rem" : "0.75rem",
        y: visible ? 10 : 0,
      }}
      transition={{ type: "spring", stiffness: 200, damping: 50 }}
      className={cn(
        "pointer-events-auto relative z-50 mx-auto flex w-full max-w-[calc(100vw-2rem)] flex-col items-center justify-between rounded-xl",
        "border border-[#E7D6FF] bg-white/80 backdrop-blur-xl px-4 py-3 lg:hidden",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export const MobileNavHeader = ({ children, className }) => {
  return (
    <div className={cn("flex w-full items-center justify-between", className)}>
      {children}
    </div>
  );
};

export const MobileNavMenu = ({ children, className, isOpen }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className={cn(
            "flex w-full flex-col gap-4 overflow-hidden pt-4",
            className
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const MobileNavToggle = ({ isOpen, onClick }) =>
  isOpen ? (
    <X className="cursor-pointer text-[#3A1F47]" onClick={onClick} />
  ) : (
    <Menu className="cursor-pointer text-[#3A1F47]" onClick={onClick} />
  );

export const NavbarLogo = () => {
  return (
    <a className="flex items-center space-x-2 px-2 py-1">
      <div className="h-8 w-8 rounded-full bg-[#FFCBDD] shadow flex items-center justify-center">
        <span className="text-xs font-bold text-[#3A1F47]">CB</span>
      </div>
      <p className="text-[18px] font-semibold text-[#3A1F47]">ChatBot</p>
    </a>
  );
};

/* ------------------------------- FIXED BUTTON ------------------------------- */
export const NavbarButton = ({
  href,
  as: Tag = "a",
  children,
  className,
  variant = "solid",
  ...props
}) => {
  const isButton = Tag === "button";

  const baseStyles =
    "px-5 py-2 rounded-full text-sm font-medium cursor-pointer transition inline-block text-center hover:-translate-y-0.5";

  const variantStyles = {
    solid: "bg-[#FFCBDD] text-[#3A1F47] hover:bg-[#FFB7D5]",
    ghost: "border border-[#E7D6FF] text-[#6B4E72] hover:bg-[#FFF2F8]",
  };

  return (
    <Tag
      {...(isButton ? {} : { href })}
      {...props}
      type={isButton ? "button" : undefined}
      className={cn(baseStyles, variantStyles[variant], className)}
    >
      {children}
    </Tag>
  );
};
