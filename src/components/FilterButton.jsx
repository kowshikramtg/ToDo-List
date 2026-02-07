import React from "react";

const filters = ["all", "completed", "pending"];

function FilterButton({ filter, setFilter }) {
  return (
    <div className="flex justify-center mb-6 space-x-2">
      {filters.map((type) => {
        return (
          <button
            key={type}
            className={`p-4 rounded-lg font-medium transition duration-200 ${filter === type ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white" : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
            onClick={() => setFilter(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        );
      })}
    </div>
  );
}

export default FilterButton;
