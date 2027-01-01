function KartuRingkasan({ judul, angka, keterangan, icon, warna }) {
  const Icon = icon;
  return (
    <div className={`relative overflow-hidden rounded-2xl ${warna} p-6 text-white shadow-sm border border-white/40 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md`}>
      <div className="absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-white/15 blur-sm pointer-events-none" />
      <div className="absolute right-8 -bottom-10 h-24 w-24 rounded-full bg-white/10 pointer-events-none" />

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-white/90">{judul}</p>
          <h3 className="mt-2 text-4xl font-bold tracking-tight">{angka}</h3>
          <p className="mt-2 text-xs font-medium text-white/80">{keterangan}</p>
        </div>
        <div className="rounded-xl bg-white/20 p-3 backdrop-blur-sm">
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

export default KartuRingkasan;
