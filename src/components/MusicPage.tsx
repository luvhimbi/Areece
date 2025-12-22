import { type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import './MusicPage.css';

const MusicPage: FC = () => {
    const navigate = useNavigate();

    const discography = [
        { id: "SYS-2025", title: "BUSINESS AS USUAL", year: "2025", tracks: "9", type: "EP", status: "STABLE", imgSrc: "assets/album_pics/bsu.jfif", spotifyId: "6p68vOsqN8E6P7Yy6nS1Wf" },
        { id: "KTK-2024", title: "KILL THE KING: THE MIXTAPE", year: "2024", tracks: "19", type: "MIXTAPE", status: "STABLE", imgSrc: "assets/album_pics/kill.jfif", spotifyId: "0OInSgG7K587W7x9DqBq6P" },
        { id: "P2-2023", title: "P2: THE BIG HEARTED BAD GUY", year: "2023", tracks: "19", type: "STUDIO ALBUM", status: "ARCHIVED", imgSrc: "assets/album_pics/Big_revenge.jpg", spotifyId: "14S7H5mPAn8S2S7H" },
        { id: "DDL-2022", title: "DEADLINES: FREE P2", year: "2022", tracks: "7", type: "EP", status: "ARCHIVED", imgSrc: "assets/album_pics/deadlines.jfif", spotifyId: "3mH7R7n8W4q9" },
        { id: "TBT-2022", title: "THE BURNING TREE", year: "2022", tracks: "10", type: "MIXTAPE", status: "ARCHIVED", imgSrc: "assets/album_pics/bt.jfif", spotifyId: "5Jk9L0n2M3P" },
        { id: "HCW-2021", title: "HEAVEN CAN WAIT (VOL. 1)", year: "2021", tracks: "11", type: "JOINT ALBUM", status: "BLUE_TAPE", imgSrc: "assets/album_pics/hvn.jfif", spotifyId: "2nL8K9P0S3V" },
        { id: "TTM-2021", title: "TODAY'S TRAGEDY, TOMORROW'S MEMORY", year: "2021", tracks: "13", type: "MIXTAPE", status: "STABLE", imgSrc: "assets/album_pics/Todays_Tragedy.jpg", spotifyId: "9H7V5C3X1B" },
        { id: "REF-2019", title: "REECE EFFECT", year: "2019", tracks: "11", type: "SOUNDTRACK", status: "LEGACY", imgSrc: "assets/album_pics/effect.jfif", spotifyId: "4Z8X2C1V9M" },
        { id: "EP21-2018", title: "AND I'M ONLY 21", year: "2018", tracks: "5", type: "EP", status: "LEGACY", imgSrc: "assets/album_pics/AND.jfif", spotifyId: "1V2C3X4Z5M" },
        { id: "FMT-2017", title: "FROM ME TO YOU & ONLY YOU", year: "2017", tracks: "15", type: "STUDIO ALBUM", status: "LEGACY", imgSrc: "assets/album_pics/FROM_ME.jfif", spotifyId: "7M8N9B0V1C" },
        { id: "PRD-2016", title: "PARADISE", year: "2016", tracks: "18", type: "STUDIO ALBUM", status: "LEGACY", imgSrc: "assets/album_pics/Paradise.jfif", spotifyId: "2X3C4V5B6N" }
    ];

    const handleDecrypt = (album: any) => {
        navigate(`/decrypt/${album.id}`, { state: { album } });
    };

    return (
        <div className="music-page-wrapper bg-black min-vh-100">
            <div className="container py-5">
                <div className="db-header mb-5">
                    <div className="status-bar mono text-green">
                        <span className="blink">●</span> DIRECTORY: /ROOT/AREECE/ARCHIVES
                    </div>
                    <h1 className="db-title text-white display-4 fw-bold">DATA_VAULT</h1>
                    <p className="db-subtitle text-muted mono">Searching discography... {discography.length} entries found.</p>
                </div>

                <div className="row g-4">
                    {discography.map((album, idx) => (
                        <div key={idx} className="col-lg-6">
                            <div className="archive-card p-3 border border-dark">
                                <div className="archive-img-box">
                                    <img src={album.imgSrc} alt={album.title} className="img-fluid" />
                                    <div className="scan-line"></div>
                                </div>

                                <div className="archive-details mt-3">
                                    <div className="detail-header d-flex justify-content-between align-items-center">
                                        <span className="album-id mono text-green">{album.id}</span>
                                        <span className={`status-badge px-2 py-1 x-small mono ${album.status.toLowerCase()}`}>
                                            {album.status}
                                        </span>
                                    </div>
                                    <h3 className="album-name text-white mt-2">{album.title}</h3>
                                    <div className="album-meta mt-2 mono text-muted x-small">
                                        <div>TYPE: <span className="text-green">{album.type}</span></div>
                                        <div>YEAR: <span className="text-green">{album.year}</span></div>
                                        <div>TRACKS: <span className="text-green">{album.tracks}</span></div>
                                    </div>
                                    <div className="archive-actions mt-4">
                                        <Button
                                            variant="outline-green"
                                            className="play-btn w-100"
                                            onClick={() => handleDecrypt(album)}
                                        >
                                            DECRYPT_SCRIPT
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MusicPage;