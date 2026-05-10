import LandingPage from "./pages/LandingPage";
import ExplorePage from "./pages/ExplorePage";
import UploadPage from "./pages/UploadPage";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import GraffitiPage from "./pages/GraffitiPage";

function App() {
    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />

            <Routes>
                <Route path="/" element={<LandingPage />} />

                <Route path="/explore" element={<ExplorePage />} />

                <Route path="/graffiti/:id" element={<GraffitiPage />} />

                {/* <Route path="/upload" element={<UploadPage />} />*/}
            </Routes>
        </div>
    );
}

export default App;
