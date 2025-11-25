import React from "react";
import { NavLink } from "react-router-dom";
import { getData } from "../context/userContext";

export default function Hero() {
  const { user } = getData();
  return (
    <section className="bg-green-50 min-h-screen flex items-center">
      <div className="container mx-auto px-6 py-24 lg:py-32">
        <div className="flex justify-center">
          <div className="max-w-4xl w-full text-center">
          <h1 className="uppercase font-bold text-2xl text-black mb-4">Welcome {user.username}</h1>
            {/* Tiny badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 shadow-sm mb-6 text-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-green-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              <span className="text-xs text-green-700 font-medium">
                New: AI-powered note organization
              </span>
            </div>

            {/* Heading */}
            <h1 className="font-bold leading-tight tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900">
              <div className="block text-green-600">
                Your thoughts, organized and accessible{" "}
                <span className=" text-gray-900">everywhere</span>
              </div>
            </h1>

            {/* Subheading */}
            <p className="text-gray-600 max-w-2xl mx-auto mt-6 text-sm sm:text-base">
              Capture ideas, organize thoughts, and collaborate seamlessly. The
              modern note-taking app that grows with you and keeps your ideas
              secure in the cloud.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <NavLink
                to={"/notes"}
                className="inline-flex items-center justify-center rounded-full bg-green-600 hover:bg-green-700 text-white px-6 py-3 text-sm font-medium shadow-md transition"
                aria-label="Start taking notes"
              >
                Start Taking Notes
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-3 h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 15.293a1 1 0 010-1.414L13.586 10 10.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                  <path
                    fillRule="evenodd"
                    d="M4 10a1 1 0 011-1h8a1 1 0 110 2H5a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </NavLink>

              <a
                href="#demo"
                className="inline-flex items-center justify-center rounded-full bg-white border border-gray-200 text-gray-800 px-6 py-3 text-sm font-medium shadow-sm transition"
                aria-label="Watch demo"
              >
                Watch Demo
              </a>
            </div>

            {/* Micro-note */}
            <p className="mt-4 text-xs text-gray-500">
              Free forever • No credit card required • 2 minutes setup
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
