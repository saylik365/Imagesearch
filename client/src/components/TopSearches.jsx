import React, { useEffect, useState } from "react";
import axios from "axios";

const TopSearches = () => {
  const [top, setTop] = useState([]);

  useEffect(() => {
    axios
      .get("/api/top-searches", { withCredentials: true })
      .then((r) => {
        if (r.data.ok) setTop(r.data.top || []);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-4 shadow-md text-gray-100 w-full max-w-xs backdrop-blur-md hover:shadow-blue-500/30 transition-all duration-300">
      <h3 className="text-lg font-semibold mb-3 text-blue-400">
        Top Searches
      </h3>

      {top.length === 0 ? (
        <p className="text-gray-400 italic text-sm">No searches yet</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {top.map((t) => (
            <div
              key={t._id}
              className="px-3 py-1 bg-gray-800/60 rounded-full text-sm hover:bg-blue-500/40 hover:text-white transition-all duration-200"
            >
              {t._id} <span className="text-gray-400">({t.count})</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TopSearches;
