import { MdCheckCircle, MdCancel } from "react-icons/md";

function NotifikasiModal({ notifikasi, onTutup }) {
  if (!notifikasi) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/25 p-4 backdrop-blur-xs transition-opacity">
      {/* outer */}
      <div className="w-full max-w-md rounded-3xl border-2 border-indigo-200/90 bg-white p-6 shadow-[0_20px_50px_-12px_rgba(100,130,230,0.28)] transition-all">
        {/* header */}
        <div className="flex items-center justify-center">
          <div className="flex flex-col gap-1 items-center">
            {notifikasi.tipe === "sukses" ? (
              <MdCheckCircle className="text-8xl font-extrabold text-green-500 animate-bounce" />
            ) : (
              <MdCancel className="text-8xl font-extrabold text-red-500 animate-bounce" />
            )}
            <h3
              className={`text-lg font-bold ${notifikasi.tipe === "gagal" ? "text-red-500" : "text-green-500"}`}
            >
              {notifikasi.tipe === "sukses" ? "Sukses" : "Gagal"}
            </h3>
            <p className="text-xs text-slate-500">{notifikasi.text}</p>
          </div>
        </div>

        {/* tombol tutup notifikasi */}
        <div className="mt-6 flex items-center justify-center gap-3">
          {/* tombol tutup */}
          <button
            type="button"
            className="rounded-xl border-2 border-indigo-400/80 bg-indigo-100 px-6 py-2.5 text-sm font-semibold text-indigo-900 shadow-[3px_3px_0px_0px_rgba(99,102,241,0.45)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-indigo-200/80 hover:shadow-[5px_5px_0px_0px_rgba(99,102,241,0.45)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus:outline-none"
            onClick={onTutup}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotifikasiModal;
