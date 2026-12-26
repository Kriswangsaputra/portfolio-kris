import {Navigate} from "react-router";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

function ProtectedRoute({ children }) {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkSession() {
            const {data} = await supabase.auth.getSession();
            setSession(data.session);
            setLoading(false);
        }
        checkSession();
    }, []);

    if (loading) return null;
    if (!session) return <Navigate to="/admin/login" replace />;
    return children;
}

export default ProtectedRoute;
