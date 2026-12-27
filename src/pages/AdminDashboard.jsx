import {supabase} from "../lib/supabaseClient";
import { useNavigate } from "react-router";
import { useOutletContext } from "react-router";

function AdminDashboard() {
    const navigate = useNavigate();
    const { user } = useOutletContext();

    return (
        <div className="flex flex-col min-h-[85vh]">
            <div className="bg-slate-100 rounded-lg p-6">
                <div>
                    <h1 className="text-3xl font-bold mb-4 text-accent">Haloo, {user?.user_metadata.full_name}. Apa Kabar?</h1>
                    <p className="text-slate-500">Selamat datang kembali di dashboard admin</p>
                </div>
            </div>
            <button
                className="bg-accent py-2 px-4 rounded-md mt-6 cursor-pointer"
                onClick={async () => {
                    const { error } = await supabase.auth.signOut();
                    if (error) {
                        console.error("Error signing out:", error.message);
                    } else {
                        navigate("/admin/login"); // Redirect to login page after logout
                    }
                }}
            >
                Keluar
            </button>
        </div>
    );
}

export default AdminDashboard;