import AuroraBackground from "../components/AuroraBackground";
import Navbar from "../components/Navbar";
import { auroraConfig } from "../data";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import { Outlet } from "react-router";


function PublicLayout() {
    return (
        <div className="bg-background text-text-primary font-body min-h-screen relative isolate">
            {auroraConfig.map((item) => {
                return(
                    <AuroraBackground key={item.id} warna={item.warna} animate={item.animate} />
                )
            })}
            <Navbar />
            <Outlet />
            <Footer />
            <ScrollToTop />
        </div>
    )
}

export default PublicLayout;