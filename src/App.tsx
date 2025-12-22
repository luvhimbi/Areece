import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import GlobalLoader from './components/GlobalLoader';
import Navbar from './components/Navbar';
import MusicPage from "./components/MusicPage";
import AlbumDetail from "./components/AlbumDetail";
import Archive from "./components/Archive";
import TerminalFooter from "./components/TerminalFooter";
import NotFound from "./components/NotFound.tsx";
import Home from "./components/Home.tsx";

function App() {
    const [loading, setLoading] = useState(true);

    return (
        <div className="bg-black min-vh-100">
            {loading ? (
                /* The loader handles the initial entrance */
                <GlobalLoader onFinished={() => setLoading(false)} />
            ) : (
                /* The site content fades in once loading is false */
                <div className="fade-in-container">
                    <Navbar />
                    <Routes>
                        <Route path="/" element={
                            <>
                               <Home/>
                            </>
                        } />
                        <Route path="/music" element={<MusicPage />} />
                        <Route path="/archive" element={<Archive />} />
                        <Route path="/decrypt/:albumId" element={<AlbumDetail />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                    <TerminalFooter />
                </div>
            )}
        </div>
    );
}

export default App;