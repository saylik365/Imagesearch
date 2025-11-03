import React from "react";

const SearchGrid = ({ results, selected, setSelected }) => {
  const toggle = (id) => {
    if (selected.includes(id)) setSelected(selected.filter((x) => x !== id));
    else setSelected([...selected, id]);
  };

  if (!results.length)
    return (
      <div className="text-gray-400 text-center py-10 italic">
        No results yet — try searching for something!
      </div>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
      {results.map((img) => (
        <div
          key={img.id}
          className="relative group rounded-xl overflow-hidden border border-gray-700/50 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300 bg-gray-900/50"
        >
          <img
            src={img.url}
            alt={img.description || "image"}
            className="w-full h-64 object-cover rounded-xl group-hover:opacity-90 transition duration-300"
          />

          {/* Checkbox */}
          <div className="absolute top-3 left-3">
            <label className="flex items-center gap-1 bg-white/90 text-black px-2 py-1 rounded-md text-sm cursor-pointer shadow-sm hover:scale-105 transition">
              <input
                type="checkbox"
                checked={selected.includes(img.id)}
                onChange={() => toggle(img.id)}
                className="accent-blue-500 w-4 h-4 cursor-pointer"
              />
              Select
            </label>
          </div>

          {/* Selected Highlight Overlay */}
          {selected.includes(img.id) && (
            <div className="absolute inset-0 bg-blue-500/25 border-2 border-blue-400/70 rounded-xl backdrop-blur-sm"></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SearchGrid;
