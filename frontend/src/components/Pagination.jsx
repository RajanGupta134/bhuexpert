import React from "react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center space-x-2 mt-6">
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          disabled={p === currentPage}
          className={`px-3 py-1 rounded ${p === currentPage ? 'bg-blue-600 text-white cursor-default' : 'bg-gray-200 hover:bg-gray-300'}`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
