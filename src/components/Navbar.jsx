import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { FiMenu, FiX, FiUser } from "react-icons/fi";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);

    const handleStorageChange = () => {
      const updatedUser = JSON.parse(localStorage.getItem("user"));
      setUser(updatedUser);
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const navLinkClass = (path) =>
    `px-4 py-2 ${
      location.pathname === path
        ? "text-yellow-400 border-b-2 border-yellow-400"
        : "hover:text-yellow-400"
    }`;

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white shadow-md z-50 p-3 flex justify-between items-center">
        <div className="text-xl font-bold text-yellow-400">
          <Link to="/">AI ChatBot</Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex md:items-center md:space-x-6">
          <Link to="/" className={navLinkClass("/")}>Home</Link>
          <Link to="/explore" className={navLinkClass("/explore")}>Explore</Link>
          <Link to="/chat" className={navLinkClass("/chat")}>Chat</Link>

          {user && user.role === "admin" && (
            <Link
              to="/admin-dashboard"
              className={navLinkClass("/admin")}
            >
              Admin
            </Link>
          )}

          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-2 px-4 py-2 hover:text-yellow-400"
              >
                <FiUser className="text-xl" />
                <span>{user.email.split("@")[0]}</span>
              </button>
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white text-gray-900 shadow-lg rounded-lg overflow-hidden">
                  <Link
                    to="/profile"
                    className="block px-4 py-2 hover:bg-gray-200"
                    onClick={() => setShowDropdown(false)}
                  >
                    View Profile
                  </Link>
                  <Link
                    to="/explore"
                    className="block px-4 py-2 hover:bg-gray-200"
                    onClick={() => setShowDropdown(false)}
                  >
                    Explore GPTs
                  </Link>
                  <Link
                    to="/settings"
                    className="block px-4 py-2 hover:bg-gray-200"
                    onClick={() => setShowDropdown(false)}
                  >
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-red-500 hover:text-white"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className={navLinkClass("/login")}>Login</Link>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white text-2xl">
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <ul className="absolute top-16 left-0 w-full bg-gray-900 flex flex-col items-center space-y-4 py-4 md:hidden z-40">
            <li><Link to="/" onClick={() => setIsOpen(false)} className="text-white hover:text-yellow-400">Home</Link></li>
            <li><Link to="/explore" onClick={() => setIsOpen(false)} className="text-white hover:text-yellow-400">Explore</Link></li>
            <li><Link to="/chat" onClick={() => setIsOpen(false)} className="text-white hover:text-yellow-400">Chat</Link></li>
            {user && user.role === "admin" && (
              <li><Link to="/admin-dashboard" onClick={() => setIsOpen(false)} className="text-white hover:text-yellow-400">Admin Dashboard</Link></li>
            )}
            {user ? (
              <>
                <li><Link to="/profile" onClick={() => setIsOpen(false)} className="text-white hover:text-yellow-400">View Profile</Link></li>
                <li><Link to="/settings" onClick={() => setIsOpen(false)} className="text-white hover:text-yellow-400">Settings</Link></li>
                <li>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsOpen(false);
                    }}
                    className="text-red-500 hover:text-white hover:bg-red-500 px-4 py-2 w-full text-center rounded"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <li><Link to="/login" onClick={() => setIsOpen(false)} className="text-white hover:text-yellow-400">Login</Link></li>
            )}
          </ul>
        )}
      </nav>
      <div className="pt-20"></div>
    </>
  );
};

export default Navbar;
