import {useState, useEffect} from "react"
import { supabase } from "../lib/supabaseClient"

function SertifikatPelatihan() {
    const [sertifikatPelatihan, setSertifikatPelatihan] = useState([]);

    useEffect(() => {
        async function ambilData(){
            const {data,error} = await supabase.from("certifications").select("*").order("id");
            if (error) {
                console.error("Error fetching certifications:", error);
            } else {
                setSertifikatPelatihan(data);
            }
        }
        ambilData();
    }, []);

    return(
        <section className="flex flex-col px-24 py-12 gap-8 items-center">
            <h2 className="font-heading text-text-primary text-3xl font-bold">Sertifikat & Pelatihan</h2>
            <div className="grid grid-cols-3 gap-8">
                {sertifikatPelatihan.map((item) => {
                    return (
                        <div key={item.id} className=" flex flex-col gap-6 items-center bg-card p-8 rounded-2xl border border-accent">
                            <h4 className="font-body text-text-primary font-bold">{item.name}</h4>
                            {item.image_url && <img src={item.image_url} alt={item.name} className="w-full" />}
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default SertifikatPelatihan;