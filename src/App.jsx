import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProjects from "./pages/AdminProject";
import { Route, Routes } from "react-router";
import GaleriDesign from "./pages/GaleriDesign";
import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";
import AdminExperiences from "./pages/AdminExperiences";


function App(){
    return(
        <Routes>
            <Route element = {<PublicLayout />  }>
                <Route path="/" element={<Home />} />
                <Route path="/galeri-design" element={<GaleriDesign />} />
            </Route>
            <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
                <Route index element={<AdminDashboard />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="experiences" element={<AdminExperiences />} />
            </Route>
            <Route path="/admin/login" element={<AdminLogin />} />
        </Routes>
    )
}

export default App;