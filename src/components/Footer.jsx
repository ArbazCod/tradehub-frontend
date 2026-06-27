import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Globe } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">

        {/* Centered on mobile, left-aligned on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-2xl font-bold text-white">
              Trade<span className="text-emerald-400">Hub</span>
            </h2>

            <p className="mt-4 text-slate-400 leading-relaxed">
              Smart portfolio tracking, stock analytics,
              watchlists, and investment insights
              in one platform.
            </p>

            <div className="flex gap-4 mt-6 justify-center md:justify-start">
              <a 
                href="https://github.com/ArbazCod" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <FaGithub size={20} />
              </a>

              <a 
                href="https://www.linkedin.com/in/arbaz17" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <FaLinkedin size={20} />
              </a>

              <a 
                href="https://my-fullstack-app-frontend.vercel.app" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 transition-colors"
              >
                <Globe size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-slate-400">
              <li>
                <Link to="/dashboard" className="hover:text-emerald-400 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/stocks" className="hover:text-emerald-400 transition-colors">
                  Markets
                </Link>
              </li>
              <li>
                <Link to="/dashboard/portfolio" className="hover:text-emerald-400 transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/dashboard/watchlist" className="hover:text-emerald-400 transition-colors">
                  Watchlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Support */}
          <div>
            <h3 className="text-white font-semibold mb-5">
              Legal
            </h3>
            <ul className="space-y-3 text-slate-400">
              <li>
                <Link to="/privacy-policy" className="hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-emerald-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-emerald-400 transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-emerald-400 transition-colors">
                  Support
                </Link>
              </li>
            </ul>

            <p className="mt-6 text-slate-500 text-sm">
              support@tradehub.com
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-slate-500 text-sm">
            © 2026 TradeHub. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            TradeHub is a virtual stock market platform.
            It does not provide financial advice.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;