import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const token = localStorage.getItem("token");

  const active = (path) =>
    location.pathname === path
      ? "text-blue-400"
      : "text-gray-300 hover:text-blue-400";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-wide text-blue-400">
          MyApp
        </Link>

        {/* Desktop Menu */}

        {/* <nav className="hidden md:flex gap-8 items-center">

          <Link className={active("/")} to="/">Home</Link>
          <Link className={active("/about")} to="/about">About</Link>

          {!token ? (
            <>
              <Link
                to="/login"
                className="border border-blue-400 px-4 py-1 rounded-lg hover:bg-blue-400"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-500 px-4 py-1 rounded-lg hover:bg-blue-600"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-1 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          )}

        </nav> */}

        {/* Mobile */}

        <nav className="hidden md:flex gap-8 items-center">

          <Link className={active("/")} to="/">Home</Link>

          <Link className={active("/about")} to="/about">About</Link>

          {/* ✅ Chat button (only when logged in) */}
          {token && (
            <Link className={active("/chat")} to="/chat">
              Chat
            </Link>
          )}

          {!token ? (
            <>
              <Link
                to="/login"
                className="border border-blue-400 px-4 py-1 rounded-lg hover:bg-blue-400"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-blue-500 px-4 py-1 rounded-lg hover:bg-blue-600"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-1 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          )}

        </nav>
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}

export default Header;