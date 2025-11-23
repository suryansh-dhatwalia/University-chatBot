import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import LandingPage from "../screens/LandingPage";
import LoginPage from "../src/components/Login/Login";
import SignupPage from "../src/components/Login/SignUp";
import Chatbox from "../screens/Chatbox";

// Classy, minimal, premium-style page transition
const pageVariants = {
  initial: {
    opacity: 0,
    y: 24,
    scale: 0.98,
    filter: "blur(8px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: [0.19, 1, 0.22, 1], // smooth, high-end feel
    },
  },
  exit: {
    opacity: 0,
    y: -16,
    scale: 0.98,
    filter: "blur(6px)",
    transition: {
      duration: 0.45,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

function AnimatedRoutes() {
  const location = useLocation();
  const prevPath = React.useRef(location.pathname);

  // We only want to animate these "UI shell" pages
  const animatedGroup = ["/", "/login", "/signup"];

  const isGoingToChat = location.pathname === "/chat-box";

  const goingToMainFromOther =
    location.pathname === "/" &&
    prevPath.current &&
    prevPath.current !== "/";

  const canAnimateHere = animatedGroup.includes(location.pathname);

  // Final rule:
  // - No animation when going to /chat-box
  // - No animation when going to / from another page
  // - Animate only for "/", "/login", "/signup" otherwise
  const shouldAnimate =
    canAnimateHere && !isGoingToChat && !goingToMainFromOther;

  React.useEffect(() => {
    prevPath.current = location.pathname;
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        className="w-full"
        {...(shouldAnimate && {
          initial: "initial",
          animate: "animate",
          exit: "exit",
          variants: pageVariants,
        })}
      >
        <Routes location={location}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* No animation when entering this route */}
          <Route path="/chat-box" element={<Chatbox />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}