import React, { useState } from "react";
import { motion } from "framer-motion";

function Feed() {
  const [text, setText] = useState("");
  const [blogs, setBlogs] = useState([]);

  function SubmitEvent(e) {
    e.preventDefault();
    if (text.trim() === "") return;

    setBlogs([...blogs, text]);
    setText("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 p-6 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-extrabold text-gray-800 drop-shadow-sm mb-6 tracking-wide">
        📝 Ankushy Patel Feed
      </h1>

      {/* Blog Input */}
      <form
        onSubmit={SubmitEvent}
        className="w-full max-w-lg bg-white/80 backdrop-blur-xl shadow-xl p-5 rounded-2xl flex gap-3 border border-gray-200"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write something amazing..."
          className="flex-1 px-4 py-2 rounded-xl border border-gray-300 bg-white focus:ring-2 focus:ring-purple-400 outline-none text-gray-700"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 hover:scale-105 active:scale-95 transition-all"
        >
          Post
        </button>
      </form>

      {/* Blog Feed */}
      <div className="mt-8 w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          ✨ Your Posts
        </h2>

        {blogs.length === 0 ? (
          <p className="text-gray-600 text-center bg-white/70 shadow p-4 rounded-xl">
            No posts yet. Start writing your thoughts! ✍️
          </p>
        ) : (
          blogs.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white hover:bg-purple-50 transition-all border border-gray-200 shadow-lg p-4 rounded-xl mb-4 cursor-pointer hover:scale-[1.02]"
            >
              <p className="text-gray-800 text-lg leading-relaxed">{item}</p>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}

export default Feed;
