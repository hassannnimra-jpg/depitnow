import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">My React App</h3>
            <p className="text-gray-400 leading-relaxed">
              A simple project built with React Router, Tailwind CSS & Firebase.
              This footer is reusable across all pages.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li className="hover:text-blue-400 transition">
                <a href="/">Home</a>
              </li>
              <li className="hover:text-blue-400 transition">
                <a href="/about">About</a>
              </li>
              <li className="hover:text-blue-400 transition">
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
            <p className="text-gray-400">Email: example@gmail.com</p>
            <p className="text-gray-400">Phone: +92 300 0000000</p>
            <p className="text-gray-400">Address: Pakistan</p>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">
              Newsletter
            </h3>
            <p className="text-gray-400 mb-3">Get updates on new features.</p>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-md bg-gray-800 border border-gray-700 text-gray-200"
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-gray-700 pt-4 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} My React App. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
