import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="text-white bg-gray-900">

      {/* Hero Section */}
      <section className="pt-32 pb-20 text-center px-6">
        <p className="text-blue-500 text-lg md:text-xl font-medium mb-4">
          Welcome to My Chat Application
        </p>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-8">
          Real-Time Chat Application
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
          A secure and scalable chat application built using React for the
          frontend and Spring Boot for the backend, with PostgreSQL as the
          database. Designed to deliver fast, reliable, and seamless
          communication.
        </p>

        <div className="mt-12 flex gap-6 justify-center">
          <Link
            to="/register"
            className="bg-blue-600 hover:bg-blue-700 px-10 py-4 rounded-2xl
                       text-lg font-semibold transition"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="border border-gray-600 px-10 py-4 rounded-2xl
                       text-lg hover:bg-gray-800 transition"
          >
            Login
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="pt-24 pb-24 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
          Why This Chat Application?
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          <div className="bg-gray-800 border border-gray-700 
                          p-10 rounded-2xl transition
                          hover:-translate-y-1 hover:shadow-2xl">
            <h3 className="text-xl font-semibold mb-4">
              Real-Time Messaging
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Messages are delivered instantly, allowing users to communicate
              smoothly without delays.
            </p>
          </div>

          <div className="bg-gray-800 border border-gray-700 
                          p-10 rounded-2xl transition
                          hover:-translate-y-1 hover:shadow-2xl">
            <h3 className="text-xl font-semibold mb-4">
              Secure Authentication
            </h3>
            <p className="text-gray-400 leading-relaxed">
              User authentication and authorization are handled securely using
              JWT-based token validation.
            </p>
          </div>

          <div className="bg-gray-800 border border-gray-700 
                          p-10 rounded-2xl transition
                          hover:-translate-y-1 hover:shadow-2xl">
            <h3 className="text-xl font-semibold mb-4">
              Responsive Interface
            </h3>
            <p className="text-gray-400 leading-relaxed">
              The application adapts seamlessly across desktops, tablets, and
              mobile devices.
            </p>
          </div>

        </div>
      </section>

      {/* Footer Divider */}
      <div className="w-full h-px bg-gray-700 opacity-60" />

    </div>
  );
}

export default Home;