import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedin, FaGithub, FaInstagram, FaFacebook } from "react-icons/fa";
import Logo from "../Logo";

function Footer() {
  return (
    <section
      className="relative overflow-hidden py-16 bg-gradient-to-b from-slate-900/95 via-slate-950/98 to-black
                       border-t border-slate-700/50 backdrop-blur-sm"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/10 via-transparent to-purple-950/10 pointer-events-none"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>

      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Logo & Company Info Section */}
          <div
            className="lg:col-span-5 p-8 bg-gradient-to-br from-slate-800/60 to-slate-900/80 
                         rounded-2xl border border-slate-700/50 backdrop-blur-sm
                         hover:border-blue-500/30 transition-all duration-500 group
                         shadow-xl hover:shadow-2xl hover:shadow-blue-500/10"
          >
            <div className="flex h-full flex-col justify-between">
              <div className="mb-8">
                <div className="mb-6 inline-flex items-center space-x-4 group-hover:scale-105 transition-transform duration-300">
                  <div
                    className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl shadow-lg
                                group-hover:shadow-blue-500/25 transition-all duration-300"
                  >
                    <Logo width="100px" />
                  </div>
                  <div>
                    <h2
                      className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 
                                 bg-clip-text text-transparent group-hover:from-blue-200 
                                 group-hover:to-purple-200 transition-all duration-300"
                    >
                      BlogSpace
                    </h2>
                    <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                      Professional Blogging Platform
                    </p>
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed mb-6 group-hover:text-slate-200 transition-colors duration-300">
                  Empowering creators and professionals to share their stories,
                  insights, and expertise through a modern, intuitive blogging
                  experience.
                </p>

                {/* Social Links */}
                <div className="flex space-x-4">
                  <Link
                    to="/"
                    className="w-10 h-10 bg-slate-700/50 rounded-lg flex items-center justify-center
                               text-slate-400 hover:text-white hover:bg-gradient-to-br 
                               hover:from-blue-600/20 hover:to-purple-600/20 hover:border-blue-500/50
                               border border-slate-600/50 transition-all duration-300
                               hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-1"
                  >
                    <FaInstagram size={20} />
                  </Link>
                  <Link
                    to="/"
                    className="w-10 h-10 bg-slate-700/50 rounded-lg flex items-center justify-center
                               text-slate-400 hover:text-white hover:bg-gradient-to-br 
                               hover:from-blue-600/20 hover:to-purple-600/20 hover:border-blue-500/50
                               border border-slate-600/50 transition-all duration-300
                               hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-1"
                  >
                    <FaFacebook size={20} />
                  </Link>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-700/50">
                <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                  &copy; {new Date().getFullYear()} BlogSpace. All rights
                  reserved.
                </p>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div
            className="lg:col-span-2 p-6 bg-gradient-to-br from-slate-800/40 to-slate-900/60 
                         rounded-xl border border-slate-700/30 backdrop-blur-sm
                         hover:border-blue-500/20 transition-all duration-300 group
                         hover:shadow-lg hover:shadow-blue-500/10"
          >
            <div className="h-full">
              <h3
                className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-200
                           group-hover:text-blue-300 transition-colors duration-300
                           bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent
                           group-hover:from-blue-300 group-hover:to-purple-300"
              >
                Company
              </h3>
              <ul className="space-y-4">
                {["Features", "Pricing", "Affiliate Program", "Press Kit"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        className="text-slate-400 hover:text-white transition-all duration-300 
                               hover:translate-x-2 flex items-center group/link
                               hover:text-blue-300 relative"
                        to="/"
                      >
                        <span
                          className="w-0 h-px bg-gradient-to-r from-blue-500 to-purple-500 
                                     group-hover/link:w-4 transition-all duration-300 mr-0 
                                     group-hover/link:mr-3"
                        ></span>
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Support Links */}
          <div
            className="lg:col-span-2 p-6 bg-gradient-to-br from-slate-800/40 to-slate-900/60 
                         rounded-xl border border-slate-700/30 backdrop-blur-sm
                         hover:border-purple-500/20 transition-all duration-300 group
                         hover:shadow-lg hover:shadow-purple-500/10"
          >
            <div className="h-full">
              <h3
                className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-200
                           group-hover:text-purple-300 transition-colors duration-300
                           bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent
                           group-hover:from-purple-300 group-hover:to-blue-300"
              >
                Support
              </h3>
              <ul className="space-y-4">
                {["Account", "Help", "Contact Us", "Customer Support"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        className="text-slate-400 hover:text-white transition-all duration-300 
                               hover:translate-x-2 flex items-center group/link
                               hover:text-purple-300 relative"
                        to="/"
                      >
                        <span
                          className="w-0 h-px bg-gradient-to-r from-purple-500 to-blue-500 
                                     group-hover/link:w-4 transition-all duration-300 mr-0 
                                     group-hover/link:mr-3"
                        ></span>
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Legal Links */}
          <div
            className="lg:col-span-3 p-6 bg-gradient-to-br from-slate-800/40 to-slate-900/60 
                         rounded-xl border border-slate-700/30 backdrop-blur-sm
                         hover:border-emerald-500/20 transition-all duration-300 group
                         hover:shadow-lg hover:shadow-emerald-500/10"
          >
            <div className="h-full">
              <h3
                className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-200
                           group-hover:text-emerald-300 transition-colors duration-300
                           bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent
                           group-hover:from-emerald-300 group-hover:to-blue-300"
              >
                Legal & Privacy
              </h3>
              <ul className="space-y-4">
                {[
                  "Terms & Conditions",
                  "Privacy Policy",
                  "Licensing",
                  "Cookie Policy",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      className="text-slate-400 hover:text-white transition-all duration-300 
                               hover:translate-x-2 flex items-center group/link
                               hover:text-emerald-300 relative"
                      to="/"
                    >
                      <span
                        className="w-0 h-px bg-gradient-to-r from-emerald-500 to-blue-500 
                                     group-hover/link:w-4 transition-all duration-300 mr-0 
                                     group-hover/link:mr-3"
                      ></span>
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-slate-700/50">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-slate-400">
              <span>Built with ❤️ for creators</span>
              <span className="hidden md:inline">•</span>
              <span>Powered by React & Modern Tech</span>
            </div>
            <div className="flex items-center space-x-4 text-sm text-slate-400">
              <span>🌟 Version 2.0</span>
              <div className="w-px h-4 bg-slate-600"></div>
              <span>Status: All Systems Operational ✅</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Footer;
