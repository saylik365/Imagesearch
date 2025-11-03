import React, { useEffect, useState } from "react";
import axios from "axios";

const HistoryList = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios
      .get("/api/history", { withCredentials: true })
      .then((r) => {
        if (r.data.ok) setHistory(r.data.history || []);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="bg-gray-900/50 border border-gray-700 rounded-2xl p-4 shadow-md text-gray-100 w-full max-w-xs mt-6 backdrop-blur-md">
      <h3 className="text-lg font-semibold mb-3 text-blue-400">
        Your Past Searches
      </h3>

      {history.length === 0 ? (
        <div className="text-gray-400 italic text-sm">No searches yet</div>
      ) : (
        <ul className="space-y-2 text-sm">
          {history.map((h) => (
            <li
              key={h._id}
              className="p-2 rounded-md bg-gray-800/60 hover:bg-gray-700/70 transition-all duration-200"
            >
              <div className="font-medium text-gray-200">{h.term}</div>
              <div className="text-gray-400 text-xs">
                {new Date(h.timestamp).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HistoryList;
