



// import React, { useContext } from "react";
// import { PropertyContext } from "../contexts/PropertyContext";

// export default function Pagination() {
//   const { currentPage, totalPages, setCurrentPage } = useContext(PropertyContext);
//   if (totalPages <= 1) return null;
//   return (
//     <div className="flex justify-center gap-2 mt-6">
//       {Array.from({ length: totalPages }, (_, i) => (
//         <button
//           key={i+1}
//           className={`px-3 py-1 rounded ${currentPage === i+1 ? "bg-blue-600 text-white" : "bg-gray-300"}`}
//           disabled={currentPage === i+1}
//           onClick={() => setCurrentPage(i+1)}
//         >
//           {i+1}
//         </button>
//       ))}
//     </div>
//   );
// }


import React from "react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const generatePages = () => {
  const pages=[];
  const showPages = 3; // Number of pages around current

  const addPage = (p) => {
    if (!pages.includes(p)) pages.push(p);
  };

  // Always show first page
  addPage(1);

  // Left side ...
  if (currentPage - showPages > 2) {
    pages.push("...");
  }

  // Middle range
  for (
    let i = Math.max(2, currentPage - showPages);
    i <= Math.min(totalPages - 1, currentPage + showPages);
    i++
  ) {
    addPage(i);
  }

  // Right side ...
  if (currentPage + showPages < totalPages - 1) {
    pages.push("...");
  }

  // Always show last page
  if (totalPages > 1) addPage(totalPages);

  return pages;
};


  const pages = generatePages();

  return (
    <div className="flex justify-center items-center gap-2 mt-6">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Prev
      </button>

      {/* Page numbers */}
      {pages.map((p, idx) =>
        p === "..." ? (
          <span key={idx} className="px-3 py-1">
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            disabled={p === currentPage}
            className={`px-3 py-1 rounded ${
              p === currentPage
                ? "bg-blue-600 text-white font-bold"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {p}
          </button>
        )
      )}

      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 border rounded disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
