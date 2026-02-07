import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Activity } from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="bg-gray-900 shadow-lg border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group"
            onClick={() => navigate("/")}
          >
            <Activity className="h-8 w-8 sm:h-10 sm:w-10 text-blue-400 group-hover:scale-110 transition-transform duration-200" />
            <span className="text-xl sm:text-2xl font-bold text-white">
              BoneAge Prediction
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-2">
            <Link
              to="/"
              className="text-gray-300 hover:text-blue-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all duration-200 font-medium"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-gray-300 hover:text-blue-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all duration-200 font-medium"
            >
              About
            </Link>
            <Link
              to="/how-it-works"
              className="text-gray-300 hover:text-blue-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all duration-200 font-medium"
            >
              How It Works
            </Link>
            <Link
              to="/contact"
              className="text-gray-300 hover:text-blue-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all duration-200 font-medium"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-blue-400 hover:bg-gray-800 rounded-lg transition-all duration-200"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col space-y-1 py-4">
              <Link
                to="/"
                className="text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-200 font-medium px-3 py-2 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/about"
                className="text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-200 font-medium px-3 py-2 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                to="/how-it-works"
                className="text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-200 font-medium px-3 py-2 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                How It Works
              </Link>
              <Link
                to="/contact"
                className="text-gray-300 hover:text-blue-400 hover:bg-gray-700 transition-all duration-200 font-medium px-3 py-2 rounded-md"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
