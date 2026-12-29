import { supabase } from "./supabaseClient";

// function upload gambar
async function uploadGambar(file, folder) {
  // ambil ekstensi image
  const extensi = file.name.split(".").pop().toLowerCase();

  // rename gambar
  const path = `${folder}/${Date.now()}.${extensi}`;

  // unggah ke bucket
  const { error } = await supabase.storage
    .from("portfolio-media")
    .upload(path, file);

  if (error) {
    console.log(error);
    return null;
  }

  // ambil alamat publik
  const { data } = supabase.storage.from("portfolio-media").getPublicUrl(path);

  return data.publicUrl;
}

export default uploadGambar;
