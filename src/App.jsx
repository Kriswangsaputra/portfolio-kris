import AuroraBackground from "./components/AuroraBackground";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import { auroraConfig } from "./data";
import { Route, Routes, useLocation } from "react-router";
import GaleriDesign from "./pages/GaleriDesign";
import ScrollToTop from "./components/ScrollToTop";


function App(){
    const location = useLocation();
    const halamanAdmin = location.pathname.startsWith("/admin");
    return(
        <div className="bg-background text-text-primary font-body min-h-screen relative isolate">
            {auroraConfig.map((item) => {
                return(
                    <AuroraBackground key={item.id} warna={item.warna} animate={item.animate} />
                )
            })}
            {halamanAdmin ? null : <Navbar />}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/galeri-design" element={<GaleriDesign />} />
                <Route path="/admin" element=
                {
                    <ProtectedRoute>
                        <AdminDashboard />
                    </ProtectedRoute>
                } />
                <Route path="/admin/login" element={<AdminLogin />} />
            </Routes>
            <Footer />
            <ScrollToTop />
        </div>
    )
}

export default App;