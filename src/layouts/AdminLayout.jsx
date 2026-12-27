import { Outlet, NavLink} from "react-router";
import {MdDashboard, MdDesignServices, MdFolder} from "react-icons/md";
import {supabase} from "../lib/supabaseClient";
import { useState, useEffect } from "react";

const adminMenu = [
    { id: 1, name: "Dashboard", link: "/admin", icon: MdDashboard },
    { id: 2, name: "Galeri Design", link: "/admin/galeri-design", icon: MdDesignServices },
    { id: 3, name: "Projects", link: "/admin/projects", icon: MdFolder }
];

function AdminLayout() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function dataUser() {
            const {data} = await supabase.auth.getUser();
            setUser(data.user);
        }
        dataUser();
    }, []);

    return (
        <div className="flex min-h-screen bg-slate-50 text-slate-800">
            <aside className="w-64 border-r border-slate-200 p-2">
                <div className="bg-slate-100 rounded-lg py-6 px-4 h-full">
                    <h1 className="text-2xl font-bold mb-8 text-accent text-center">Kris Portfolio</h1>
                    <nav className="mt-8 text-slate-600">
                        <ul className="space-y-2">
                            {adminMenu.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <li key={item.id}>
                                        <NavLink to={item.link} end={item.link === "/admin"} className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-4 rounded-lg transition-colors ${
                                            isActive
                                            ? "bg-blue-500 text-slate-100 font-medium"
                                            : "text-slate-600 hover:bg-blue-500 hover:text-slate-100"
                                        }`
                                        }>
                                            <Icon className="text-lg" />
                                            {item.name}
                                        </NavLink>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>                        
                </div>
            </aside>
            <main className="flex-1 p-2">
                <Outlet context={{user}}/>
            </main>
        </div>
    );
}

export default AdminLayout;