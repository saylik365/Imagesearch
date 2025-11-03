import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import TopSearches from "../components/TopSearches";
import SearchGrid from "../components/SearchGrid";
import HistoryList from "../components/HistoryList";

const Home = () => {
  const [term, setTerm] = useState("");
  const [results, setResults] = useState([]);
  const [selected, setSelected] = useState([]);
  const [user, setUser] = useState(null);

  // check login
  useEffect(() => {
    axios
      .get("/auth/user", { withCredentials: true })
      .then((r) => {
        if (r.data.ok) setUser(r.data.user);
      })
      .catch(() => {
        window.location.href = "/";
      });
  }, []);

  // search function
  const doSearch = async () => {
    if (!term.trim()) return;
    try {
      const res = await axios.post(
        "/api/search",
        { term: term.trim() },
        { withCredentials: true }
      );
      if (res.data.ok) {
        setResults(res.data.results);
        setSelected([]);
      } else {
        alert("Search failed");
      }
    } catch (err) {
      alert("Search failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6 relative overflow-hidden">
      {/* floating background glows */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-indigo-700 opacity-30 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-700 opacity-30 blur-3xl rounded-full animate-pulse"></div>

      {/* Header */}
      <motion.div
        className="w-full max-w-6xl flex justify-between items-center mb-10 z-10"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-transparent bg-clip-text drop-shadow-lg">
          Image<span className="text-white">Search</span>
        </h2>

        <div>
          {user ? (
            <>
              <span className="text-gray-300 mr-4">Hi, <span className="font-semibold">{user.name}</span></span>
              <a
                href="http://localhost:5000/auth/logout"
                className="px-4 py-2 rounded-full bg-gradient-to-r from-red-500 to-pink-600 hover:scale-105 transition-transform duration-200 shadow-lg"
              >
                Logout
              </a>
            </>
          ) : (
            <a
              href="/"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 transition-transform duration-200 shadow-lg"
            >
              Login
            </a>
          )}
        </div>
      </motion.div>

      {/* Search Input */}
      <motion.div
        className="flex gap-3 mb-8 w-full max-w-2xl z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          placeholder="Search for images..."
          className="flex-1 px-5 py-3 rounded-full bg-gray-800 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-gray-900 shadow-inner"
        />
        <button
          onClick={doSearch}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg"
        >
          Search
        </button>
      </motion.div>

      {/* Selected counter */}
      <div className="text-gray-400 mb-4 z-10">
        Selected: <span className="text-blue-400 font-semibold">{selected.length}</span> images
      </div>

      {/* Main content */}
      <motion.div
        className="w-full max-w-6xl flex flex-col md:flex-row gap-6 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        <div className="flex-1 bg-gray-800/30 backdrop-blur-xl rounded-2xl p-5 shadow-xl border border-gray-700">
          <SearchGrid
            results={results}
            selected={selected}
            setSelected={setSelected}
          />
        </div>

        <div className="w-full md:w-80 flex flex-col gap-6">
          <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-gray-700">
            <TopSearches />
          </div>
          <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-4 shadow-lg border border-gray-700">
            <HistoryList />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
