import React from "react";

function Filters({ filters, setFilters }) {
  return (
    <div className="bg-panel p-4 rounded-md space-y-4">
      <h3 className="text-white font-heading">
        Filter Results
      </h3>

      <div>
        <label className="text-sm text-textLight">
          Name (contains)
        </label>
        <input
          value={filters.name}
          onChange={(e) =>
            setFilters({ ...filters, name: e.target.value })
          }
          className="w-full mt-1 bg-inputBg p-2 rounded text-white"
        />
      </div>

      <div className="grid gap-4 lg:gap-0 md:grid-cols-3 lg:grid-cols-1">
        <div>
          <label className="text-sm text-textLight">
            Minimum Score
          </label>
          <input
            type="text"
            value={filters.minScore}
            onChange={(e) =>
              setFilters({ ...filters, minScore: e.target.value })
            }
            className="w-full mt-1 bg-inputBg p-2 rounded text-white"
          />
        </div>

        <div className="md:col-span-2">
          <label className="text-sm text-textLight">
            Order By
          </label>
          <select
            value={filters.orderBy}
            onChange={(e) =>
              setFilters({ ...filters, orderBy: e.target.value })
            }
            className="w-full mt-1 bg-inputBg p-2 rounded text-white"
          >
            <option value="release">Release Date</option>
            <option value="score">Score</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() =>
            setFilters({
              name: "",
              minScore: "",
              orderBy: "release",
            })
          }
          className="bg-accent text-white px-4 py-2 rounded"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default Filters;
