import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);
  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      appwriteService.getPost(slug).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    appwriteService.deletePost(post.$id).then((status) => {
      if (status) {
        appwriteService.deleteFile(post.featuredImage);
        navigate("/all-posts");
      }
    });
  };

  return post ? (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-100">
      <Container>
        {/* Back Button */}
        <div className="mb-6">
          <Link
            to="/all-posts"
            className="inline-flex items-center space-x-2 text-sm sm:text-base font-medium 
                       text-gray-300 hover:text-indigo-400 transition-colors duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 sm:w-6 sm:h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
            <span>Back to All Posts</span>
          </Link>
        </div>

        {/* Featured Image */}
        <div className="w-full flex justify-center mb-8 relative">
          <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-lg border border-gray-800/50 bg-gray-900">
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="w-full h-[400px] sm:h-[500px] md:h-[600px] object-cover object-center"
            />
          </div>

          {/* Author Controls */}
          {isAuthor && (
            <div className="absolute top-6 right-6 flex space-x-3">
              <Link to={`/edit-post/${post.$id}`}>
                <Button
                  bgColor="bg-green-600 hover:bg-green-500"
                  className="px-4 py-2 rounded-lg shadow-md text-white text-sm font-medium"
                >
                  Edit
                </Button>
              </Link>
              <Button
                bgColor="bg-red-600 hover:bg-red-500"
                onClick={deletePost}
                className="px-4 py-2 rounded-lg shadow-md text-white text-sm font-medium"
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        {/* Post Title */}
        <div className="text-center mb-6">
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight 
                         bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 
                         bg-clip-text text-transparent drop-shadow-lg"
          >
            {post.title}
          </h1>
        </div>

        {/* Post Content */}
        <div className="max-w-4xl mx-auto">
          <div
            className="prose prose-invert prose-lg sm:prose-xl leading-relaxed 
                       prose-headings:text-indigo-400 prose-a:text-blue-400 
                       prose-a:no-underline hover:prose-a:underline
                       prose-strong:text-purple-300 prose-img:rounded-xl"
          >
            {parse(post.content)}
          </div>
        </div>
      </Container>
    </div>
  ) : null;
}
