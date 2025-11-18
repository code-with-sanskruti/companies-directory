// src/components/Pagination.jsx
export default function Pagination({ page, setPage, totalPages }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-6 mt-10">

      <button
        onClick={() => setPage((p) => Math.max(p - 1, 1))}
        disabled={page === 1}
        className={`
          px-4 py-2 rounded-lg font-medium transition
          ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-white shadow hover:bg-gray-200"}
        `}
      >
        ← Prev
      </button>

      <span className="text-lg font-semibold">
        Page {page} of {totalPages}
      </span>

      <button
        onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
        disabled={page === totalPages}
        className={`
          px-4 py-2 rounded-lg font-medium transition
          ${page === totalPages ? "bg-gray-300 cursor-not-allowed" : "bg-white shadow hover:bg-gray-200"}
        `}
      >
        Next →
      </button>

    </div>
  );
}
