import React from "react";
import { Container, Logo, LogoutBtn } from "../index";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus,
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus,
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus,
    },
  ];

  return (
    <header
      className="sticky top-0 z-50 bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-slate-900/95 
                     backdrop-blur-xl shadow-2xl border-b border-slate-700/50 text-white
                     before:absolute before:inset-0 before:bg-gradient-to-r before:from-blue-900/10 
                     before:via-transparent before:to-purple-900/10 before:pointer-events-none
                     relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-800/5 to-slate-900/20 pointer-events-none"></div>

      <Container>
        <nav className="flex items-center justify-between py-4 relative z-10">
          {/* Logo Section */}
          <div className="flex items-center group">
            <Link
              to="/"
              className="flex items-center space-x-3 transition-transform duration-300 
                                   hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-400/50 
                                   focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg p-2"
            >
              <div
                className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl 
                            shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300
                            group-hover:from-blue-400 group-hover:to-purple-500"
              >
                <Logo width="60px" />
              </div>
              <div className="hidden sm:block">
                <h1
                  className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 
                             bg-clip-text text-transparent group-hover:from-blue-200 
                             group-hover:to-purple-200 transition-all duration-300"
                >
                  SN_Blogs
                </h1>
                <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                  Professional Platform
                </p>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center">
            <ul className="flex items-center gap-2 sm:gap-3 md:gap-4 mr-4">
              {navItems.map(
                (item) =>
                  item.active && (
                    <li key={item.name}>
                      <button
                        onClick={() => navigate(item.slug)}
                        className="relative px-4 py-2.5 text-sm font-medium rounded-xl 
                                 transition-all duration-300 ease-out
                                 bg-slate-800/50 border border-slate-700/50
                                 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20
                                 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/25
                                 text-slate-200 hover:text-white
                                 focus:outline-none focus:ring-2 focus:ring-blue-400/50
                                 group overflow-hidden
                                 hover:-translate-y-0.5 active:translate-y-0"
                      >
                        <span className="relative z-10">{item.name}</span>
                        <div
                          className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-purple-600/0 
                                      group-hover:from-blue-600/10 group-hover:to-purple-600/10 
                                      transition-all duration-300 rounded-xl"
                        ></div>
                      </button>
                    </li>
                  )
              )}
            </ul>

            {/* Logout Button Container */}
            {authStatus && (
              <div className="flex items-center pl-4 border-l border-slate-700/50">
                <div
                  className="bg-gradient-to-r from-red-600/10 to-red-500/10 p-1 rounded-xl 
                              border border-red-500/20 hover:border-red-400/40 transition-all duration-300
                              hover:shadow-lg hover:shadow-red-500/20"
                >
                  <LogoutBtn />
                </div>
              </div>
            )}
          </div>
        </nav>
      </Container>

      {/* Bottom gradient line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r 
                    from-transparent via-blue-500/50 to-transparent"
      ></div>
    </header>
  );
}

export default Header;
