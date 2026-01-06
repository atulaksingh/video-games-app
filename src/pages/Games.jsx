import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Filters from "../components/Filters";
import GameCard from "../components/GameCard";
import Loader from "../components/Loader";
import axios from "axios";

function Games() {
  const [filters, setFilters] = useState({
    name: "",
    minScore: "",
    orderBy: "release",
  });

  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
        const response = await axios.get(`${API_BASE_URL}/games`);

        const gamesData = response?.data?.data || [];

        setGames(gamesData);
        setFilteredGames(gamesData);
      } catch (error) {
        console.error("Failed to fetch games", error);
        setGames([]);
        setFilteredGames([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGames();
  }, []);

  useEffect(() => {
    let result = [...games];

    if (filters.name) {
      result = result.filter((g) =>
        g.attributes.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }

    if (filters.minScore) {
      const value = filters.minScore.trim();

      if (value.includes("-")) {
        const parts = value.split("-");
        const min = Number(parts[0]);
        const max = Number(parts[1]);

        if (!isNaN(min) && !isNaN(max)) {
          result = result.filter((g) => {
            const rating = Number(g.attributes.rating);
            return rating >= min && rating <= max;
          });
        }
      }

      else {
        const min = Number(value);

        if (!isNaN(min)) {
          result = result.filter((g) => {
            const rating = Number(g.attributes.rating);
            return rating >= min;
          });
        }
      }
    }

    if (filters.orderBy === "name") {
      result.sort((a, b) => a.attributes.name.localeCompare(b.attributes.name));
    }

    if (filters.orderBy === "score") {
      result.sort(
        (a, b) => Number(b.attributes.rating) - Number(a.attributes.rating)
      );
    }

    if (filters.orderBy === "release") {
      result.sort(
        (a, b) =>
          new Date(b.attributes.firstReleaseDate) -
          new Date(a.attributes.firstReleaseDate)
      );
    }

    setFilteredGames(result);
    setCurrentPage(1);
  }, [filters, games]);

  const totalPages = Math.ceil(filteredGames.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedGames = filteredGames.slice(startIndex, endIndex);

  return (
    <div className="min-h-screen bg-gradient-to-b from-bgStart to-bgEnd font-body">
      <Header />

      <div className="px-6 pb-10 grid gap-6 lg:grid-cols-[300px_1fr]">
        <Filters filters={filters} setFilters={setFilters} />

        <div className="space-y-4">
          {loading ? (
            <Loader />
          ) : (
            paginatedGames.map((game) => <GameCard key={game.id} game={game} />)
          )}

          {!loading && totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-4 py-2 bg-panel text-white rounded disabled:opacity-40"
              >
                Prev
              </button>

              <span className="text-textLight">
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-4 py-2 bg-panel text-white rounded disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Games;
