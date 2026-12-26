import {supabase} from "../lib/supabaseClient";
import { useNavigate } from "react-router";

function AdminDashboard() {
    const navigate = useNavigate();
    return (
        <div className="flex flex-col items-center justify-center min-h-[85vh]">
            <h1 className="font-heading text-text-primary text-3xl font-bold mb-6">Admin Dashboard</h1>
            <p className="font-body text-text-secondary text-lg">Selamat datang di dashboard admin!</p>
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