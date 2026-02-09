import React from "react";

function About() {
  return (
    <div className="bg-gray-900 text-white min-h-screen px-6 pt-24 pb-20">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About This Application
          </h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            This chat application is developed using React for the frontend and
            Spring Boot for the backend, with PostgreSQL as the database. The
            focus is on clean design, secure communication, and scalability.
          </p>
        </div>

        {/* Content Cards */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* Tech Stack */}
          <div className="bg-gray-800 border border-gray-700 p-8 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4">
              Technology Stack
            </h2>
            <ul className="space-y-3 text-gray-300">
              <li>React.js for frontend development</li>
              <li>Spring Boot for backend REST APIs</li>
              <li>PostgreSQL as the relational database</li>
              <li>JWT-based authentication and authorization</li>
              <li>RESTful API architecture</li>
            </ul>
          </div>

          {/* Features */}
          <div className="bg-gray-800 border border-gray-700 p-8 rounded-xl">
            <h2 className="text-2xl font-semibold mb-4">
              Application Features
            </h2>
            <ul className="space-y-3 text-gray-300">
              <li>One-to-one messaging between users</li>
              <li>Secure login and registration system</li>
              <li>Message deletion functionality</li>
              <li>Token-secured API endpoints</li>
              <li>Responsive and modern user interface</li>
            </ul>
          </div>

        </div>

        {/* Footer Note */}
        <div className="mt-16 text-center text-gray-500">
          <p>
            This project demonstrates hands-on experience in building a full-stack
            web application using React for the frontend, Spring Boot for the backend,
            and PostgreSQL as the database.
          </p>
        </div>

      </div>

      {/* Footer Divider (same as Home) */}
      <div className="w-full h-px bg-gray-700 opacity-60 mt-20" />
    </div>
  );
}

export default About;