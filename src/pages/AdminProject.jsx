import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";
import { MdAdd, MdEdit, MdDelete, MdNavigateNext, MdNavigateBefore, MdSearch, MdClose, MdImage, MdCheckCircle, MdCancel, MdCloudUpload } from "react-icons/md";

function AdminProjects() {
    const [projects, setProjects] = useState([]);
    const [halaman, setHalaman] = useState(1);
    const [kataKunci, setKataKunci] = useState("");
    const [tambahProject, setTambahProject] = useState(false);

    // state tambah project
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [link, setLink] = useState("")
    const [isDummy, setIsDummy] = useState(false)
    const [idEdit, setIdEdit] = useState(null)
    const [menyimpan, setMenyimpan] = useState(false)

    // state fileGambar
    const [fileGambar, setFileGambar] = useState(null)
    const [pratinjau, setPratinjau] = useState(null)

    // handil pilih gambar dan pratinjau
    function handlePilihGambar(e){
        const file = e.target.files[0];
        if (!file) {
            return
        }else {
            setFileGambar(file);
            setPratinjau(URL.createObjectURL(file));
        }
    }

    // function upload gambar
    async function uploadGambar(file) {
        
        // ambil ekstensi image
        const extensi = file.name.split(".").pop().toLowerCase();

        // rename gambar
        const path = `projects/${Date.now()}.${extensi}`

        // unggah ke bucket
        const {error} = await supabase.storage
        .from("portfolio-media")
        .upload(path, file)

        if (error) {
            console.log(error);
            return null;
        }

        // ambil alamat publik
        const {data} = supabase.storage
        .from("portfolio-media")
        .getPublicUrl(path)

        return data.publicUrl;
    }
    
    // state popup hapus
    const [hapusId, setHapusId] = useState(null);
    // disable tombol hapus saat proses menghapus
    const [menghapus, setMenghapus] = useState(false)

    // state notifikasi berhasil dan gagal
    const [notifikasi, setNotifikasi] = useState(null);

    function tampilNotifikasi(tipe, text){
        setNotifikasi({tipe,text});
        setTimeout(()=> setNotifikasi(null), 3000);
    }

    const hasil = projects.filter((item) => 
        (item.title || "").toLowerCase().includes(kataKunci.toLowerCase())
    );

    const perHalaman = 5;
    const totalHalaman = Math.ceil(hasil.length/perHalaman);
    const awal = (halaman - 1)*perHalaman;
    const dataHalaman = hasil.slice(awal, awal+perHalaman);

    // function asyncron untuk ambil data dari database
    async function fetchProjects() {
        const { data, error } = await supabase.from("projects").select("*").order("id",{ascending:false});
        if (error) {
            console.error("Error fetching projects:", error.message);
        } else {
            setProjects(data);
        }
    }

    // fungsiasyncron untuk handle submit
    async function handleSubmit(e) {
        e.preventDefault();

        // proses menyimpan, user harus menunggu
        setMenyimpan(true);

        // image url
        let imageUrl = null;

        // upload image nya dulu
        if (fileGambar) {
            imageUrl = await uploadGambar(fileGambar);

            if(!imageUrl) {
                setMenyimpan(false);
                tampilNotifikasi("gagal", "Gambar gagal diunggah!");
                return
            }
        }

        // object
        const dataProject = {title, description, link, is_dummy : isDummy};
        if (imageUrl) dataProject.image_url = imageUrl;

        // variabel respons
        let respon;

        // query
        if(idEdit) {
            respon = await supabase
            .from("projects")
            .update(dataProject)
            .eq("id", idEdit)
        } else {
            respon = await supabase 
            .from("projects")
            .insert(dataProject);
        }

        // proses menyimpan selesai
        setMenyimpan(false)

        if (respon.error) {
            // menampilkan error
            console.log(respon.error);

            // notifikasi
            tampilNotifikasi("gagal", idEdit ? "Project gagal diupdate!" : "Project gagal ditambahkan!")

            // menghentikan program
            return
        } else {
            // mengosongkan form
            setTitle("");
            setDescription("");
            setLink("");
            setIsDummy(false);

            // memanggil data untuk ditampilkan di ui
            fetchProjects();

            // menutup popup
            setTambahProject(false)

            // notifikasi
            tampilNotifikasi("sukses", idEdit ? "Project berhasil diupdate!" : "Project berhasil ditambahkan!")
        }
    }

    // fungsi asycron handle hapus
    async function handleHapus(id) {

        // ini semacam proses menunggu agar user tidak bisa klik berkali kali
        setMenghapus(true);

        // query hapus
        const {error} = await supabase
        .from("projects")
        .delete()
        .eq("id", id)

        setMenghapus(false);

        setHapusId(null);

        if (error) {
            console.log(error);

            // notifikasi
            tampilNotifikasi("gagal", "Project gagal dihapus!")

            return
        } else {

            if (dataHalaman.length === 1 && halaman > 1) {
                setHalaman(halaman-1)
            }

            fetchProjects();

            // notifikasi
            tampilNotifikasi("sukses", "Project berhasil dihapus!")
        }
    }

    // fungsi edit, menampilkan data di form edit
    function bukaEdit(project) {

        setTitle(project.title || "");
        setDescription(project.description || "");  
        setLink(project.link || "");
        setIsDummy(project.is_dummy);   
        setIdEdit(project.id);
        setTambahProject(true);
        setFileGambar(null);
        setPratinjau(project.image_url || null);
    }

    // fungsi buka tambah
    function bukaTambah() {
        setTitle("");
        setDescription("");  
        setLink("");
        setIsDummy(false);   
        setIdEdit(null);
        setTambahProject(true);
        setFileGambar(null);
        setPratinjau(null);
    }
        

    useEffect(() => {
        fetchProjects();
    }, []);

    return (
        <div className="flex flex-col gap-2 min-h-[85vh]">
            <div className="flex justify-between items-center bg-slate-100 rounded-lg p-6">
                <div>
                    <h1 className="text-3xl font-bold mb-4 text-accent">Daftar Projects</h1>
                    <p className="text-slate-500">Silakan maintenance project sesuai dengan kebutuhan.</p>
                </div>

                {/* tombol tambah project */}
                <button
                    className="rounded-xl border-2 border-indigo-400/80 bg-indigo-100 px-6 py-2.5 text-sm font-semibold text-indigo-900 shadow-[3px_3px_0px_0px_rgba(99,102,241,0.45)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-indigo-200/80 hover:shadow-[5px_5px_0px_0px_rgba(99,102,241,0.45)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
                    onClick={() =>
                        // Handle tambah project
                        bukaTambah()
                    }
                >
                    <MdAdd className="inline-block mr-2" />
                    Tambah Project
                </button>
            </div>
            <div className="bg-slate-100 rounded-lg p-6 overflow-x-auto flex flex-col gap-4">
                {/* pagination */}
                <div className="flex justify-between items-center">

                    {/* ini bagian search */}
                    <div className="relative flex justify-between items-center gap-1 p-2">
                        {kataKunci === "" && <MdSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />}
                        <input 
                            type="text"
                            name="text"
                            id="text"
                            placeholder="Cari Project..."
                            value={kataKunci}
                            onChange={(e) => {setKataKunci(e.target.value); setHalaman(1);}}
                            className={`w-full rounded-xl border-2 border-slate-800 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:-translate-x-0.5 focus:-translate-y-0.5 focus:border-indigo-600 focus:shadow-[4px_4px_0px_0px_rgba(79,70,229,1)] focus:outline-none ${kataKunci === "" ? "pl-7" : "pl-4 pr-10"}`}
                            />
                        {kataKunci && (
                            <button
                                onClick={() => { setKataKunci(""); setHalaman(1); }}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"

                            >
                                <MdClose />
                            </button>
                        )}
                    </div>

                    {/* tombol pagination */}
                    <div className="flex gap-3 items-center justify-around text-slate-100">

                        {/* tombol before */}
                        <button 
                        onClick={() => setHalaman(halaman-1)}
                        disabled={halaman === 1}
                        className="bg-slate-400 p-2 rounded cursor-pointer hover:bg-blue-100 hover:text-blue-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <MdNavigateBefore />
                        </button>

                        {/* nomor pagination */}
                        {Array.from({length: totalHalaman}, (_,i) => i+1).map((nomor) =>(
                            <button 
                                key={nomor}
                                onClick={() => setHalaman(nomor)}
                                className={`py-1 px-3 rounded hover:bg-blue-100 hover:text-blue-400 ${
                                    halaman === nomor
                                    ?"bg-blue-100 text-blue-500"
                                    :"bg-slate-200 text-slate-500"
                                }`}
                            >{nomor}</button>
                        ))}

                        {/* tombol next */}
                        <button
                        onClick={() => setHalaman(halaman+1)}
                        disabled = {halaman >= totalHalaman}
                        className="bg-slate-400 p-2 rounded cursor-pointer hover:bg-blue-100 hover:text-blue-400 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <MdNavigateNext/>
                        </button>
                        {/* -------------- */}
                    </div>


                </div>
                <table className="min-w-full divide-y divide-slate-200 text-left">
                    <thead className="bg-slate-50 text-slate-500 text-sm">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">No</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Image</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Link</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-slate-200">
                        {dataHalaman.map((project, index) => (
                            <tr key={project.id} className="border-t border-slate-100 hover:bg-blue-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{awal+index+1}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{project.title}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                    {!project.image_url
                                    ?<MdImage className="object-cover rounded w-16" />
                                    :<img src={project.image_url} alt={project.title} className="object-cover rounded w-16" />}
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-500"><p className="line-clamp-2 max-w-md">{project.description}</p></td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                                        Visit Project
                                    </a>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <button
                                        className="bg-blue-100 py-2 px-4 rounded-md text-blue-500 hover:bg-blue-500 hover:text-white"
                                        onClick={() => {
                                            // Handle edit
                                            bukaEdit(project);
                                        }}
                                    >
                                        <MdEdit />
                                    </button>
                                    <button
                                        className="ml-4 bg-red-50 py-2 px-4 rounded-md text-red-500 hover:text-white hover:bg-red-500"
                                        onClick={() => {
                                            // Handle Hapus
                                            setHapusId(project.id);
                                        }}
                                    >
                                        <MdDelete />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* ini popup tambah project */}
            {tambahProject && (
                // outer
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/25 p-4 backdrop-blur-xs transition-opacity">

                    {/* background inner */}
                    <div className="w-full max-w-md rounded-3xl border-2 border-indigo-200/90 bg-white p-6 shadow-[0_20px_50px_-12px_rgba(100,130,230,0.28)] transition-all">

                        {/* header tambah project */}
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-lg font-bold text-[#6482E6]">
                                {idEdit ? "Edit Project" : "Tambah Project"}
                                </h3>
                                <p className="mt-1 text-xs text-slate-500">
                                {idEdit ? "Ubah sesuai dengan data yang ingin diupdate" : "Isi detail singkat di bawah untuk menambahkan project."}
                                </p>
                            </div>
                            
                            {/* <!-- Tombol Close */}
                            <button 
                                type="button" 
                                className="rounded-xl bg-indigo-50/80 p-2 text-indigo-400 transition-all hover:bg-indigo-100 hover:text-indigo-600 active:scale-90 focus:outline-none"
                                onClick={() =>
                                    setTambahProject(false)
                                }
                            >
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* form */}
                        <form onSubmit={handleSubmit}>
                            {/* wrapper form input */}
                            <div className="mt-5 space-y-4">

                                {/* inputan title */}
                                <div>
                                    <label className="mb-1.5 block text-xs font-semibold text-indigo-950">
                                    Nama Project
                                    </label>
                                    <input 
                                    type="text" 
                                    placeholder="Misal: Redesign Landing Page..." 
                                    className="w-full rounded-xl border border-indigo-200/80 bg-indigo-50/30 px-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 transition-all duration-200 focus:-translate-y-0.5 focus:border-[#6482E6] focus:bg-white focus:shadow-[0_4px_14px_-2px_rgba(100,130,230,0.25)] focus:outline-none"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    />
                                </div>

                                {/* inputan deskripsi */}
                                <div>
                                    <label className="mb-1.5 block text-xs font-semibold text-indigo-950">
                                    Deskripsi
                                    </label>
                                    <textarea 
                                    rows="3" 
                                    placeholder="Catatan tambahan..." 
                                    className="w-full rounded-xl border border-indigo-200/80 bg-indigo-50/30 px-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 transition-all duration-200 focus:-translate-y-0.5 focus:border-[#6482E6] focus:bg-white focus:shadow-[0_4px_14px_-2px_rgba(100,130,230,0.25)] focus:outline-none"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    ></textarea>
                                </div>

                                {/* inputan Link */}
                                <div>
                                    <label className="mb-1.5 block text-xs font-semibold text-indigo-950">
                                    Link
                                    </label>
                                    <input 
                                    type="text" 
                                    placeholder="Misal: https://github.io..." 
                                    className="w-full rounded-xl border border-indigo-200/80 bg-indigo-50/30 px-4 py-2.5 text-sm text-slate-700 placeholder:text-slate-400 transition-all duration-200 focus:-translate-y-0.5 focus:border-[#6482E6] focus:bg-white focus:shadow-[0_4px_14px_-2px_rgba(100,130,230,0.25)] focus:outline-none"
                                    value={link}
                                    onChange={(e) => setLink(e.target.value)}
                                    />
                                </div>

                                {/* input Gambar */}
                                <div>
                                    <label className="mb-1.5 block text-xs font-semibold text-indigo-950">
                                        Gambar Project
                                    </label>

                                    <label
                                        htmlFor="project-image"
                                        className="group flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-indigo-200/80 bg-indigo-50/30 px-4 py-6 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6482E6] hover:bg-white hover:shadow-[0_4px_14px_-2px_rgba(100,130,230,0.2)]"
                                    >
                                        {pratinjau ? (<><img src={pratinjau} alt="Pratinjau" className="object-cover rounded-xl w-32"/> <p className="mt-1 text-xs text-slate-400">
                                            Klik gambar untuk mengganti
                                        </p> </>) : (<><div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100/80 text-[#6482E6] transition-transform duration-200 group-hover:scale-110">
                                            <MdCloudUpload className="text-xl" />
                                        </div>

                                        <p className="text-sm font-medium text-indigo-950">
                                            Klik untuk unggah gambar
                                        </p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            PNG, JPG, atau WEBP (Maks. 2MB)
                                        </p></> )}
                                        

                                        <input
                                            id="project-image"
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handlePilihGambar}
                                        />
                                    </label>
                                </div>


                                {/* inputan isDummy */}
                                <div>
                                    <label className="group inline-flex cursor-pointer select-none items-center gap-3">
                                    <div className="relative flex items-center justify-center">
                                        {/* Input Asli*/}
                                        <input 
                                        type="checkbox" 
                                        className="peer h-5 w-5 cursor-pointer appearance-none rounded-lg border-2 border-indigo-200 bg-indigo-50/40 transition-all duration-200 hover:border-indigo-400 checked:scale-105 checked:border-[#6482E6] checked:bg-[#6482E6] checked:shadow-[0_3px_10px_rgba(100,130,230,0.4)] active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
                                        checked={isDummy}
                                        onChange={(e) => setIsDummy(e.target.checked)}
                                        />
                                        
                                        {/* Ikon Centang */}
                                        <svg 
                                        className="pointer-events-none absolute h-3.5 w-3.5 scale-50 text-white opacity-0 transition-all duration-200 peer-checked:scale-100 peer-checked:opacity-100" 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor" 
                                        strokeWidth="3.5"
                                        >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>

                                    {/* Label Teks */}
                                    <span className="text-sm font-medium text-slate-600 transition-colors group-hover:text-indigo-950">
                                        Project Dummy
                                    </span>
                                    </label>
                                </div>
                            </div>

                            {/* wrapper footer */}
                            <div className="mt-6 flex items-center justify-end gap-3">

                                {/* tombol batal */}
                                <button 
                                    type="button" 
                                    className="rounded-xl border border-indigo-200 bg-white px-5 py-2.5 text-sm font-medium text-indigo-600 transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50/70 active:scale-95 focus:outline-none"
                                    onClick={() =>
                                        setTambahProject(false)
                                    }
                                >
                                    Batal
                                </button>

                                {/* tombol simpan */}
                                <button 
                                    type="submit" 
                                    className="rounded-xl border-2 border-indigo-400/80 bg-indigo-100 px-6 py-2.5 text-sm font-semibold text-indigo-900 shadow-[3px_3px_0px_0px_rgba(99,102,241,0.45)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-indigo-200/80 hover:shadow-[5px_5px_0px_0px_rgba(99,102,241,0.45)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                                    disabled={menyimpan}
                                >
                                    {menyimpan ? "Sedang Menyimpan..." : idEdit ? "Update Project" : "Tambah Project"}
                                    
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ini popup notifikasi hapus */}
            {hapusId && (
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
                                onClick={() =>
                                    setHapusId(null)
                                }
                            >
                                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {/* Footer untuk tombol hapusnya */}
                        <div className="mt-6 flex items-center justify-end gap-3">

                            {/* tombol batal */}
                            <button 
                                type="button" 
                                className="rounded-xl border border-indigo-200 bg-white px-5 py-2.5 text-sm font-medium text-indigo-600 transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50/70 active:scale-95 focus:outline-none"
                                onClick={() =>
                                    setHapusId(null)
                                }
                            >
                                Batal
                            </button>

                            {/* tombol Hapus */}
                            <button 
                                type="button" 
                                className="rounded-xl border-2 border-red-400/80 bg-red-100 px-6 py-2.5 text-sm font-semibold text-red-900 shadow-[3px_3px_0px_0px_rgba(239,68,68,0.45)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-red-200/80 hover:shadow-[5px_5px_0px_0px_rgba(239,68,68,0.45)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={menghapus}
                                onClick={() => {
                                    handleHapus(hapusId);
                                }}
                                >
                                    {menghapus ? "Sedang menghapus..." : "Hapus Project"}
                                    
                            </button>
                        </div>
                    </div>
                    
                </div>
            )}

            {/* popup notifikasi berhasil ataupun gagal */}
            {notifikasi && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/25 p-4 backdrop-blur-xs transition-opacity">

                    {/* outer */}
                    <div className="w-full max-w-md rounded-3xl border-2 border-indigo-200/90 bg-white p-6 shadow-[0_20px_50px_-12px_rgba(100,130,230,0.28)] transition-all">

                        {/* header */}
                        <div className="flex items-center justify-center">
                            <div className="flex flex-col gap-1 items-center">
                                {notifikasi.tipe === "sukses" ? <MdCheckCircle className="text-8xl font-extrabold text-green-500 animate-bounce"/> : <MdCancel className="text-8xl font-extrabold text-red-500 animate-bounce"/>}
                                <h3 className={`text-lg font-bold ${ notifikasi.tipe === "gagal" ? "text-red-500" : "text-green-500"}`}>
                                    {notifikasi.tipe === "sukses" ? "Sukses" : "Gagal"}
                                </h3>
                                <p className="text-xs text-slate-500">
                                    {notifikasi.text}
                                </p>
                            </div>
                        </div>

                        {/* tombol tutup notifikasi */}
                        <div className="mt-6 flex items-center justify-center gap-3">
                            {/* tombol simpan */}
                            <button 
                                type="button" 
                                className="rounded-xl border-2 border-indigo-400/80 bg-indigo-100 px-6 py-2.5 text-sm font-semibold text-indigo-900 shadow-[3px_3px_0px_0px_rgba(99,102,241,0.45)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-indigo-200/80 hover:shadow-[5px_5px_0px_0px_rgba(99,102,241,0.45)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus:outline-none"
                                onClick={() => (
                                    setNotifikasi(null)
                                )}
                                >
                                Tutup   
                            </button>
                        </div>

                    </div>
                    
                </div>
            )}

        </div>
    )
}
export default AdminProjects;