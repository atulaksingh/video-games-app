import React from "react";

function GameCard({ game }) {
  const { name, rating, summary, firstReleaseDate } = game.attributes;

  let formattedDate = "N/A";

  if (firstReleaseDate) {
    const date = new Date(firstReleaseDate);
    if (!isNaN(date.getTime())) {
      formattedDate = date.toLocaleDateString();
    }
  }

  return (
    <div className="bg-panel p-4 rounded-md flex justify-between gap-4">
      <div className="flex-1">
        <h4 className="text-white font-heading text-lg">
          {name}
        </h4>

        <p className="text-sm text-textLight">
          Release Date: {formattedDate}
        </p>

        <p className="text-sm text-textLight mt-2 line-clamp-3">
          {summary || "No description available"}
        </p>
      </div>

      <div className="flex items-center">
        <span className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold">
          {rating ? Math.round(Number(rating)) : "NA"}
        </span>
      </div>
    </div>
  );
}

export default GameCard;
