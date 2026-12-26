import {useState} from "react"
import { supabase } from "../lib/supabaseClient";
import { useNavigate } from "react-router";

function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [status, setStatus] = useState("Diam");
    const navigate = useNavigate();

   
    async function handleLogin(event) {
        event.preventDefault();
        setStatus("Tunggu")
        // Login logic here
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });
        if (error) {
            console.error("Login error:", error.message);
            setStatus("Gagal");
        } else {
            console.log("Login successful:", data);
            setStatus("Berhasil");
            
            navigate("/admin");
        }

    }

    return (
        <section className="flex flex-col items-center justify-center min-h-[85vh]">
            <div className=" flex flex-col bg-card p-8 border border-accent rounded-2xl w-96 gap-6">
                <h2 className="font-heading text-text-primary text-2xl text-center">Halo, Kris! Apa kabar?</h2>
                <form onSubmit={handleLogin} className="flex flex-col gap-6">
                    <div className="flex flex-col">
                        <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="border border-accent rounded-lg px-4 py-2 outline-none focus:border-accent focus:ring-accent/30 focus:ring-2 w-full text-text-primary"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="admin@gmail.com"
                            required
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="block text-text-secondary text-sm font-bold mb-2" htmlFor="password">
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            className="border border-accent rounded-lg px-4 py-2 outline-none focus:border-accent focus:ring-accent/30 focus:ring-2 w-full text-text-primary"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-accent py-2 rounded-md w-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" disabled={status === "Tunggu"}
                        >
                            Masuk
                    </button>
                </form>
                <div>
                    {status === "Tunggu" && <p className="text-blue-500">Mohon Menunggu...</p>}
                    {status === "Gagal" && 
                        <div className="bg-red-500 text-center py-2 rounded-md w-full">
                            <p className="text-text-primary">Login Gagal, Email atau password salah!.</p>
                        </div>
                    }
                    {status === "Berhasil" && 
                    <div className="bg-green-500 text-center py-2 rounded-md w-full">
                        <p className="text-text-primary">Login Berhasil, Selamat Datang!</p>
                    </div>
                    }
                </div>
            </div>
        </section>
    )
}

export default AdminLogin;