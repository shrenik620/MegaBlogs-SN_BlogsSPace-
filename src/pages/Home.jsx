import React, { useEffect, useState } from "react";
import appwriteService from "../appwrite/config";
import { Container, PostCard } from "../components";
import { useSelector } from "react-redux";

function Home() {
  const userData = useSelector((state) => state.auth.userData);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);

  if (!userData) {
    return (
      <div
        className="w-full py-20 flex items-center justify-center min-h-screen 
                    bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-800/95 
                    relative before:absolute before:inset-0 before:bg-gradient-to-tr 
                    before:from-blue-950/20 before:via-transparent before:to-purple-950/10 
                    before:pointer-events-none"
      >
        {/* Floating Background Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <Container>
          <div className="flex flex-col items-center justify-center relative z-10">
            {/* Welcome Card */}
            <div
              className="max-w-2xl w-full p-12 bg-gradient-to-br from-slate-800/60 to-slate-900/80 
                          rounded-3xl border border-slate-700/50 backdrop-blur-xl shadow-2xl
                          hover:border-blue-500/30 transition-all duration-500 group
                          hover:shadow-blue-500/10 text-center"
            >
              {/* Icon */}
              <div
                className="mb-8 mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 
                            rounded-2xl flex items-center justify-center shadow-lg
                            group-hover:shadow-blue-500/25 transition-all duration-300
                            group-hover:scale-110 group-hover:rotate-3"
              >
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>

              <h1
                className="text-4xl md:text-5xl font-bold mb-8 
                           bg-gradient-to-r from-white via-blue-200 to-purple-300 
                           bg-clip-text text-transparent
                           group-hover:from-blue-200 group-hover:to-purple-200 
                           transition-all duration-500 "
              >
                Welcome to BlogSpace
              </h1>

              <p
                className="text-slate-300 text-xl leading-relaxed mb-8 
                           group-hover:text-slate-200 transition-colors duration-300"
              >
                Please sign in to explore the latest articles, share your
                thoughts, and join our community of creators and professionals.
              </p>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  {
                    icon: "📚",
                    title: "Rich Content",
                    desc: "Discover amazing articles",
                  },
                  {
                    icon: "✍️",
                    title: "Create Posts",
                    desc: "Share your expertise",
                  },
                  {
                    icon: "🌟",
                    title: "Professional",
                    desc: "Enterprise-grade platform",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30
                                           hover:bg-slate-600/40 transition-all duration-300 group/feature"
                  >
                    <div className="text-2xl mb-2 group-hover/feature:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-white font-semibold text-sm mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-slate-400 text-xs">{feature.desc}</p>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="flex justify-center space-x-4">
                <button
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 
                                 text-white font-semibold rounded-xl shadow-lg
                                 hover:shadow-blue-500/25 hover:scale-105 
                                 transition-all duration-300 focus:outline-none 
                                 focus:ring-4 focus:ring-blue-500/50"
                >
                  Get Started
                </button>
                <button
                  className="px-8 py-4 bg-slate-700/50 border border-slate-600/50 
                                 text-slate-200 font-semibold rounded-xl
                                 hover:bg-slate-600/50 hover:border-blue-500/30 
                                 transition-all duration-300 focus:outline-none 
                                 focus:ring-4 focus:ring-slate-500/50"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div
        className="w-full py-20 flex items-center justify-center min-h-screen 
                    bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-800/95 
                    relative before:absolute before:inset-0 before:bg-gradient-to-tr 
                    before:from-purple-950/20 before:via-transparent before:to-blue-950/10 
                    before:pointer-events-none"
      >
        {/* Floating Background Elements */}
        <div className="absolute top-32 left-20 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute bottom-32 right-20 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl animate-pulse delay-1500"></div>

        <Container>
          <div className="flex flex-col items-center justify-center relative z-10">
            {/* Empty State Card */}
            <div
              className="max-w-2xl w-full p-12 bg-gradient-to-br from-slate-800/60 to-slate-900/80 
                          rounded-3xl border border-slate-700/50 backdrop-blur-xl shadow-2xl
                          hover:border-purple-500/30 transition-all duration-500 group
                          hover:shadow-purple-500/10 text-center"
            >
              {/* Icon */}
              <div
                className="mb-8 mx-auto w-20 h-20 bg-gradient-to-br from-purple-500 to-emerald-600 
                            rounded-2xl flex items-center justify-center shadow-lg
                            group-hover:shadow-purple-500/25 transition-all duration-300
                            group-hover:scale-110 group-hover:rotate-6"
              >
                <svg
                  className="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </div>

              <h1
                className="text-4xl md:text-5xl font-bold mb-6 
                           bg-gradient-to-r from-white via-purple-200 to-emerald-300 
                           bg-clip-text text-transparent
                           group-hover:from-purple-200 group-hover:to-emerald-200 
                           transition-all duration-500"
              >
                Ready to Create?
              </h1>

              <p
                className="text-slate-300 text-xl leading-relaxed mb-8 
                           group-hover:text-slate-200 transition-colors duration-300"
              >
                Be the first to create a post and share your thoughts with the
                community. Your voice matters and we're excited to see what
                you'll share!
              </p>

              {/* Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div
                  className="p-6 bg-gradient-to-br from-purple-600/10 to-purple-700/20 
                              rounded-xl border border-purple-500/20 hover:border-purple-400/40 
                              transition-all duration-300 group/card hover:shadow-lg hover:shadow-purple-500/20"
                >
                  <div className="text-3xl mb-4 group-hover/card:scale-110 transition-transform duration-300">
                    ✍️
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">
                    Write Your First Post
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Share your expertise, stories, or insights with our
                    community.
                  </p>
                </div>

                <div
                  className="p-6 bg-gradient-to-br from-emerald-600/10 to-emerald-700/20 
                              rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 
                              transition-all duration-300 group/card hover:shadow-lg hover:shadow-emerald-500/20"
                >
                  <div className="text-3xl mb-4 group-hover/card:scale-110 transition-transform duration-300">
                    🚀
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">
                    Start Your Journey
                  </h3>
                  <p className="text-slate-400 text-sm">
                    Join thousands of creators sharing valuable content daily.
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <button
                className="px-10 py-4 bg-gradient-to-r from-purple-600 to-emerald-600 
                               text-white font-semibold rounded-xl shadow-lg
                               hover:shadow-purple-500/25 hover:scale-105 
                               transition-all duration-300 focus:outline-none 
                               focus:ring-4 focus:ring-purple-500/50
                               hover:from-purple-500 hover:to-emerald-500"
              >
                Create Your First Post
              </button>
            </div>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div
      className="w-full py-16 min-h-screen bg-gradient-to-br from-slate-950/95 via-slate-900/90 to-slate-800/95 
                   relative before:absolute before:inset-0 before:bg-gradient-to-tr before:from-blue-950/20 
                   before:via-transparent before:to-purple-950/10 before:pointer-events-none"
    >
      {/* Floating Background Elements */}
      <div className="absolute top-40 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-40 right-10 w-80 h-80 bg-purple-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-600/3 to-purple-600/3 rounded-full blur-3xl animate-pulse delay-2000"></div>

      <Container>
        <div className="relative z-10">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center space-x-3 mb-6 px-6 py-3 
                          bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-full 
                          border border-slate-600/30 backdrop-blur-sm"
            >
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-slate-300 text-sm font-medium">
                {posts.length} Active Posts
              </span>
            </div>

            <h1
              className="text-4xl md:text-6xl font-bold mb-6 
                         bg-gradient-to-r from-white via-blue-200 to-purple-300 
                         bg-clip-text text-transparent"
            >
              Shrenik's Content Hub
            </h1>

            <p className="text-slate-400 text-xl max-w-3xl mx-auto leading-relaxed">
              Explore the latest insights, stories, and expertise from our
              community of creators and professionals.
            </p>
          </div>

          {/* Posts Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {posts.map((post, index) => (
              <div
                key={post.$id}
                className="bg-gradient-to-br from-slate-800/60 to-slate-900/80 rounded-2xl shadow-xl 
                         hover:shadow-2xl hover:shadow-blue-500/20 border border-slate-700/50
                         transform hover:-translate-y-3 transition-all duration-500 ease-out
                         flex flex-col h-full hover:border-blue-500/40 group
                         backdrop-blur-sm relative overflow-hidden
                         before:absolute before:inset-0 before:bg-gradient-to-br 
                         before:from-blue-500/5 before:via-transparent before:to-purple-500/5 
                         before:opacity-0 before:group-hover:opacity-100 before:transition-all 
                         before:duration-500 before:pointer-events-none
                         hover:scale-105 animation-delay-100"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Shine Effect */}
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent 
                              -translate-x-full group-hover:translate-x-full transition-transform duration-1000 
                              pointer-events-none"
                ></div>

                {/* Content */}
                <div className="relative z-10 h-full">
                  <PostCard {...post} />
                </div>

                {/* Bottom Gradient Line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r 
                              from-transparent via-blue-500/30 to-transparent 
                              group-hover:via-blue-500/60 transition-all duration-300"
                ></div>
              </div>
            ))}
          </div>

          {/* Load More Section */}
          <div className="text-center mt-16">
            <div
              className="inline-flex flex-col items-center space-y-4 p-8 
                          bg-gradient-to-br from-slate-800/40 to-slate-900/60 rounded-2xl 
                          border border-slate-700/30 backdrop-blur-sm hover:border-blue-500/30 
                          transition-all duration-300 group hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div
                className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 
                            rounded-2xl flex items-center justify-center group-hover:scale-110 
                            transition-transform duration-300"
              >
                <svg
                  className="w-8 h-8 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 14l-7 7m0 0l-7-7m7 7V3"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white group-hover:text-blue-300 transition-colors duration-300">
                That's all for now!
              </h3>
              <p className="text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
                Check back soon for more amazing content from our community.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Home;
