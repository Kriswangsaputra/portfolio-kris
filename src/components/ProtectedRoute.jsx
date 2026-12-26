import {navigate} from "react-router";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabaseClient";

function ProtectedRoute({ children }) {
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function checkSession() {
            const { data: { session } } = await supabase.auth.getSession();
            setSession(session);
            setLoading(false);
        }
        checkSession();
    }, []);

    if (loading) return null;
    if (!session) {
        navigate("/admin/login");
        return null;
    }
    return children;
}