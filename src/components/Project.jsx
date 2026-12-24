import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient"

function Project(props) {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        async function ambilData(){
            const {data,error} = await supabase.from("projects").select("*").eq("is_dummy", props.isDummy).order("id");
            if (error) {
                console.error(error);
            } else {
                setProjects(data)
            }
        }
        ambilData();
    }, [props.isDummy]);

    return(
        <section className="flex flex-col px-24 py-12 gap-8 items-center">
            <h2 className="font-heading text-text-primary text-3xl font-bold">{props.sectionName}</h2>
            <div className="grid grid-cols-2 gap-12">
                {projects.map((item) => {
                     return (
                        <motion.div
                        key={item.id}
                        initial={{opacity:0, y:80}}
                        whileInView={{opacity:1, y:0}}
                        transition={{duration:1}}
                        >
                            <div className="flex gap-3 bg-card border border-accent rounded-2xl p-6">
                                <div className="flex flex-col gap-3">
                                    <h2 className="font-heading font-bold text-2xl text-accent">{item.title}</h2>
                                    <p className="font-body text-base">{item.description}</p>
                                    <a href={item.link} className="bg-accent w-2xs px-6 py-4 mt-6 rounded-2xl text-center">{props.tombol}</a>
                                </div>
                                {item.image_url && <img src={item.image_url} alt={item.title} className="size-85" />}
                            </div>
                        </motion.div>
                        )
                })}
            </div>
        </section>

    )
}

export default Project;