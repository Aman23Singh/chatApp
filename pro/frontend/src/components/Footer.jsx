import React from 'react'
import { Link } from 'react-router-dom';
import '../App.css';


function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-8 grid md:grid-cols-3 gap-6">

        {/* Logo / About */}
        <div>
          <h2 className="text-lg font-semibold text-blue-400">MyApp</h2>
          <p className="text-sm mt-2">
            Built with React, Spring Boot, and PostgreSQL. Secure authentication and modern UI.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-white">Quick Links</h3>
          <Link to="/" className="hover:text-blue-400">Home</Link>
          <Link to="/about" className="hover:text-blue-400">About</Link>
          <Link to="/login" className="hover:text-blue-400">Login</Link>
          <Link to="/register" className="hover:text-blue-400">Sign Up</Link>
        </div>

        {/* Contact / Info */}
        <div>
          <h3 className="font-semibold text-white">Contact</h3>
          <p className="text-sm mt-2">rvst2311@gmail.com</p>
          <p className="text-sm">India 🇮🇳</p>
        </div>
      </div>

      {/* Bottom line */}
      <div className="border-t border-gray-700 text-center py-4 text-sm">
        {new Date().getFullYear()} MyApp. Made with ❤️ by Aman Singh.   
      </div>
    </footer>
  );
}

export default Footer
