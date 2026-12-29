function KonfirmasiHapus({ terbuka, menghapus, onHapus, onBatal }) {
  if (!terbuka) return null;

  return (
    // outer
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/25 p-4 backdrop-blur-xs transition-opacity">
      {/* outer */}
      <div className="w-full max-w-md rounded-3xl border-2 border-indigo-200/90 bg-white p-6 shadow-[0_20px_50px_-12px_rgba(100,130,230,0.28)] transition-all">
        {/* header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#6482E6]">
              Yakin untuk menghapus data?
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Data yang sudah dihapus tidak bisa dikembalikan
            </p>
          </div>

          {/* <!-- Tombol Close */}
          <button
            type="button"
            className="rounded-xl bg-indigo-50/80 p-2 text-indigo-400 transition-all hover:bg-indigo-100 hover:text-indigo-600 active:scale-90 focus:outline-none"
            onClick={onBatal}
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Footer untuk tombol hapusnya */}
        <div className="mt-6 flex items-center justify-end gap-3">
          {/* tombol batal */}
          <button
            type="button"
            className="rounded-xl border border-indigo-200 bg-white px-5 py-2.5 text-sm font-medium text-indigo-600 transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50/70 active:scale-95 focus:outline-none"
            onClick={onBatal}
          >
            Batal
          </button>

          {/* tombol Hapus */}
          <button
            type="button"
            className="rounded-xl border-2 border-red-400/80 bg-red-100 px-6 py-2.5 text-sm font-semibold text-red-900 shadow-[3px_3px_0px_0px_rgba(239,68,68,0.45)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-red-200/80 hover:shadow-[5px_5px_0px_0px_rgba(239,68,68,0.45)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={menghapus}
            onClick={onHapus}
          >
            {menghapus ? "Sedang menghapus..." : "Hapus Project"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default KonfirmasiHapus;
