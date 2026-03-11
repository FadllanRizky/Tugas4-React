import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  // Detect scroll untuk efek navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { path: "/clients", label: "Clients", icon: "👥", icon2: "🤝" },
    { path: "/about", label: "About", icon: "ℹ️", icon2: "✨" },
    { path: "/contact", label: "Contact", icon: "📞", icon2: "💬" },
  ];

  const handleLogout = () => {
    // Animasi logout
    const button = document.getElementById("logout-btn");
    button.style.transform = "scale(0.95)";
    setTimeout(() => {
      localStorage.removeItem("token");
      window.location.href = "/";
    }, 200);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-gradient-to-r from-indigo-950/95 via-purple-950/95 to-pink-950/95 backdrop-blur-xl shadow-2xl py-2"
          : "bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 py-3"
      }`}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-between items-center">
          {/* Logo dengan animasi yang lebih hidup */}
          <Link
            to="/dashboard"
            className="flex items-center space-x-3 group cursor-pointer"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 rounded-xl flex items-center justify-center shadow-lg transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-300 animate-pulse">
                <span className="text-2xl transform group-hover:scale-110 transition-transform duration-300">
                  👔
                </span>
              </div>
              {/* Lingkaran animasi di belakang logo */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300 -z-10"></div>
            </div>
            <div className="overflow-hidden">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 bg-clip-text text-transparent transform group-hover:translate-x-1 transition-transform duration-300">
                Client Manager
              </h1>
              <p className="text-xs text-purple-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Manage your clients with style
              </p>
            </div>
          </Link>

          {/* Desktop Menu dengan efek hover yang lebih menarik */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onMouseEnter={() => setHoveredLink(index)}
                onMouseLeave={() => setHoveredLink(null)}
                className={`relative px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center space-x-2 overflow-hidden group ${
                  location.pathname === link.path
                    ? "text-indigo-900"
                    : "text-white hover:text-white"
                }`}
              >
                {/* Background dengan efek slide - warna lebih vibrant */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 transition-transform duration-300 ${
                    location.pathname === link.path
                      ? "translate-x-0"
                      : "-translate-x-full group-hover:translate-x-0"
                  }`}
                ></div>
                
                {/* Isi link */}
                <span className="relative z-10 transition-transform duration-300 group-hover:scale-110 inline-block">
                  {hoveredLink === index ? link.icon2 : link.icon}
                </span>
                <span className="relative z-10 font-medium">{link.label}</span>
                
                {/* Efek shimmer dengan warna cerah */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700"></div>
              </Link>
            ))}
            
            <button
              id="logout-btn"
              onClick={handleLogout}
              className="ml-4 px-5 py-2.5 bg-gradient-to-r from-red-500/30 to-pink-500/30 hover:from-red-500 hover:to-pink-500 rounded-xl transition-all duration-300 flex items-center space-x-2 border border-red-400/30 hover:border-pink-300 group relative overflow-hidden"
            >
              <span className="relative z-10 transform group-hover:rotate-12 transition-transform duration-300">
                🚪
              </span>
              <span className="relative z-10">Logout</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>

          {/* Mobile Menu Button dengan animasi hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-10 h-10 rounded-lg hover:bg-white/10 transition-colors focus:outline-none"
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div
                className={`w-6 h-0.5 bg-gradient-to-r from-indigo-200 to-pink-200 transition-all duration-300 ${
                  isMenuOpen ? "rotate-45 translate-y-1.5" : ""
                }`}
              ></div>
              <div
                className={`w-6 h-0.5 bg-gradient-to-r from-indigo-200 to-pink-200 my-1.5 transition-all duration-300 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              ></div>
              <div
                className={`w-6 h-0.5 bg-gradient-to-r from-indigo-200 to-pink-200 transition-all duration-300 ${
                  isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                }`}
              ></div>
            </div>
          </button>
        </div>

        {/* Mobile Menu dengan animasi yang lebih smooth */}
        <div
          className={`md:hidden transition-all duration-500 ease-in-out ${
            isMenuOpen
              ? "max-h-96 opacity-100 translate-y-0"
              : "max-h-0 opacity-0 -translate-y-4 pointer-events-none"
          }`}
        >
          <div className="py-4 space-y-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                  location.pathname === link.path
                    ? "bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-white shadow-lg"
                    : "hover:bg-white/20 text-white bg-white/5 backdrop-blur-sm"
                }`}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  animation: `slideIn 0.3s ease-out ${index * 0.1}s both`,
                }}
              >
                <span className="mr-3 text-xl">{link.icon}</span>
                <span className="font-medium">{link.label}</span>
                {location.pathname === link.path && (
                  <span className="float-right text-white">✓</span>
                )}
              </Link>
            ))}
            
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-3 bg-gradient-to-r from-red-500/30 to-pink-500/30 hover:from-red-500 hover:to-pink-500 rounded-xl transition-all duration-300 transform hover:scale-105 text-white group backdrop-blur-sm"
            >
              <span className="mr-3 text-xl group-hover:rotate-12 inline-block transition-transform">
                🚪
              </span>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress bar untuk scroll dengan warna lebih vibrant */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20">
        <div
          className="h-full bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 transition-all duration-300"
          style={{
            width: `${(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%`,
          }}
        ></div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </nav>
  );
}

export default Navbar;