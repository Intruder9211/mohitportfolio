import { NavLink } from 'react-router-dom';
import { Home, User, Briefcase, Layers } from 'lucide-react';

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-3 left-3 right-3 z-50 md:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="p-[1.5px] rounded-2xl bg-gradient-to-r from-[#E66A42] via-[#B9B5AA] to-[#E66A42] animate-border-flow shadow-[0_14px_36px_rgba(23,23,23,0.12)]">
        <div className="bg-white/95 backdrop-blur-md rounded-[15px] px-2 py-2 grid grid-cols-5 items-center">
        {/* Left: About */}
        <NavLink
          to="/about"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors ${
              isActive ? 'text-[#E66A42]' : 'text-[#77746E] hover:text-[#171717]'
            }`
          }
        >
          <User className="w-4 h-4" />
          <span className="text-[10px] font-medium">About</span>
        </NavLink>

        {/* Left: Work */}
        <NavLink
          to="/work"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors ${
              isActive ? 'text-[#E66A42]' : 'text-[#77746E] hover:text-[#171717]'
            }`
          }
        >
          <Layers className="w-4 h-4" />
          <span className="text-[10px] font-medium">Work</span>
        </NavLink>

        {/* Center: Home (Visually Highlighted) */}
        <NavLink
          to="/"
          end
          className="flex flex-col items-center justify-center -mt-4"
        >
          {({ isActive }) => (
            <>
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow-md border-2 border-[#F8F7F3] transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'bg-[#E66A42] text-white'
                    : 'bg-[#171717] text-white hover:bg-[#E66A42]'
                }`}
              >
                <Home className="w-5 h-5" />
              </div>
              <span
                className={`text-[10px] font-semibold mt-0.5 ${
                  isActive ? 'text-[#E66A42]' : 'text-[#171717]'
                }`}
              >
                Home
              </span>
            </>
          )}
        </NavLink>

        {/* Right: Experience */}
        <NavLink
          to="/experience"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl transition-colors ${
              isActive ? 'text-[#E66A42]' : 'text-[#77746E] hover:text-[#171717]'
            }`
          }
        >
          <Briefcase className="w-4 h-4" />
          <span className="text-[10px] font-medium">Experience</span>
        </NavLink>

        {/* Right: WhatsApp */}
        <a
          href="https://wa.me/917303061282"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[#77746E] hover:text-[#E66A42] transition-colors active:scale-95"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 fill-current"
            aria-hidden="true"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.422-.469.563-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
          </svg>
          <span className="text-[10px] font-medium">WhatsApp</span>
        </a>
        </div>
      </div>
    </nav>
  );
}
