import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";

function Pagination({ halaman, totalHalaman, onGantiHalaman }) {
  return (
    <div className="flex gap-3 items-center justify-around text-slate-100">
      {/* tombol before */}
      <button
        onClick={() => onGantiHalaman(halaman - 1)}
        disabled={halaman === 1}
        className="bg-slate-400 p-2 rounded cursor-pointer hover:bg-blue-100 hover:text-blue-400 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <MdNavigateBefore />
      </button>

      {/* nomor pagination */}
      {Array.from({ length: totalHalaman }, (_, i) => i + 1).map((nomor) => (
        <button
          key={nomor}
          onClick={() => onGantiHalaman(nomor)}
          className={`py-1 px-3 rounded hover:bg-blue-100 hover:text-blue-400 ${
            halaman === nomor
              ? "bg-blue-100 text-blue-500"
              : "bg-slate-200 text-slate-500"
          }`}
        >
          {nomor}
        </button>
      ))}

      {/* tombol next */}
      <button
        onClick={() => onGantiHalaman(halaman + 1)}
        disabled={halaman >= totalHalaman}
        className="bg-slate-400 p-2 rounded cursor-pointer hover:bg-blue-100 hover:text-blue-400 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <MdNavigateNext />
      </button>
      {/* -------------- */}
    </div>
  );
}

export default Pagination;
