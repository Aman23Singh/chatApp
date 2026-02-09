import React from "react";

export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search users..."
      className="m-3 px-3 py-2 rounded bg-gray-700 text-white outline-none w-[90%]"
    />
  );
} 