import React from 'react';
import { Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const TopBar: React.FC = () => {
  return (
    <div className="store-topbar bg-[#2d8680] px-4 py-2 text-xs text-white sm:text-sm">
      <div className="mx-auto flex max-w-[88rem] flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
        {/* Left: Email */}
        <div className="min-w-0">
          <a href="mailto:Joe.tippens@email.com" className="flex items-center justify-center gap-2 font-medium transition-opacity hover:opacity-85 sm:justify-start">
            <Mail size={18} />
            <span className="break-all sm:break-normal">Joe.tippens@email.com</span>
          </a>
        </div>

        {/* Right: Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-end sm:gap-5">
          <Link to="/about" className="hover:opacity-85 transition-opacity font-medium">
            About us
          </Link>
          <span className="hidden text-white/40 md:inline">|</span>
          <Link to="/contact" className="hover:opacity-85 transition-opacity font-medium">
            Contact us
          </Link>
          <span className="hidden text-white/40 md:inline">|</span>
          <Link to="/shipping-policy" className="hover:opacity-85 transition-opacity font-medium">
            Shipping & Return
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
