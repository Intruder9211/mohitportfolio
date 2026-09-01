import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Magnetic from "./Magnetic";

const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  const email = "singhmohit101103@gmail.com";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <Magnetic strength={0.3}>
      <motion.button
        onClick={copyToClipboard}
        data-cursor={copied ? "COPIED! ✔" : "COPY 📋"}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative px-6 py-3.5 text-sm font-semibold text-center rounded-full bg-midnight/90 border border-white/20 text-white w-[13rem] cursor-pointer overflow-hidden shadow-xl backdrop-blur-md hover:border-lavender hover:bg-white/10 transition-colors"
      >
        <AnimatePresence mode="wait">
          {copied ? (
            <motion.div
              className="flex items-center justify-center gap-2 text-mint font-bold"
              key="copied"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              <img src="/assets/copy-done.svg" className="w-4 h-4" alt="copy Icon" />
              <span>Email Copied!</span>
            </motion.div>
          ) : (
            <motion.div
              className="flex items-center justify-center gap-2 text-neutral-200"
              key="copy"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <img src="/assets/copy.svg" className="w-4 h-4" alt="copy icon" />
              <span>Copy Email Address</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </Magnetic>
  );
};

export default CopyEmailButton;
