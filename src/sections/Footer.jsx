const Footer = () => {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-5 pb-8 text-sm text-neutral-400 c-space mt-20 border-t border-white/5 pt-6">
      <div className="flex gap-4 text-xs sm:text-sm">
        <span>Designed & Built with ❤️ by <span className="text-white font-semibold">Mohit Singh</span></span>
      </div>
      <p className="text-xs sm:text-sm">© {new Date().getFullYear()} Mohit Singh. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
