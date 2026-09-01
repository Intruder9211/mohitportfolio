import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export const CustomCursor = () => {
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 24, stiffness: 350, mass: 0.5 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if device is touch screen
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check what element is under the cursor
      const target = e.target.closest("[data-cursor], a, button, input, textarea");
      if (target) {
        const customText = target.getAttribute("data-cursor");
        if (customText) {
          setCursorText(customText);
          setIsHovered(true);
        } else {
          setCursorText("");
          setIsHovered(true);
        }
      } else {
        setCursorText("");
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Primary Context Pill Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      >
        <motion.div
          animate={{
            scale: cursorText ? 1 : isHovered ? 1.8 : 1,
            width: cursorText ? "auto" : isHovered ? 36 : 14,
            height: cursorText ? 36 : isHovered ? 36 : 14,
            borderRadius: 9999,
          }}
          transition={{ type: "spring", stiffness: 450, damping: 25 }}
          className={`flex items-center justify-center transition-colors ${
            cursorText
              ? "px-4 py-1.5 bg-lavender text-white shadow-[0_0_25px_rgba(122,87,219,0.7)] border border-white/20 font-bold text-xs tracking-wider"
              : isHovered
              ? "bg-white/20 backdrop-blur-sm border border-white/40 shadow-[0_0_15px_rgba(255,255,255,0.4)]"
              : "bg-lavender shadow-[0_0_12px_#7a57db]"
          }`}
        >
          {cursorText && (
            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              className="whitespace-nowrap font-mono uppercase font-bold text-[11px]"
            >
              {cursorText}
            </motion.span>
          )}
        </motion.div>
      </motion.div>
    </>
  );
};

export default CustomCursor;
