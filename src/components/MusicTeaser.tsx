import { type FC } from 'react';
import Button from './Button';
import { useNavigate } from 'react-router-dom';
import './MusicTeaser.css';

const MusicTeaser: FC = () => {
    const navigate = useNavigate();

    // Matching the data structure of MusicPage for seamless navigation
    const albums = [
        { id: "P2-2023", title: "P2: THE BIG HEARTED BAD GUY", year: "2023", tracks: "19", type: "STUDIO ALBUM", status: "ARCHIVED", imgSrc: "assets/album_pics/Big_revenge.jpg", spotifyId: "14S7H5mPAn8S2S7H" },
        { id: "TTM-2021", title: "TODAY'S TRAGEDY...", year: "2021", tracks: "13", type: "MIXTAPE", status: "STABLE", imgSrc: "assets/album_pics/Todays_Tragedy.jpg", spotifyId: "9H7V5C3X1B" },
        { id: "PRD-2016", title: "PARADISE", year: "2016", tracks: "18", type: "STUDIO ALBUM", status: "LEGACY", imgSrc: "assets/album_pics/Paradise.jfif", spotifyId: "2X3C4V5B6N" },
    ];

    const handleDecrypt = (album: any) => {
        // Redirects directly to the decryption detail view
        navigate(`/decrypt/${album.id}`, { state: { album } });
    };

    return (
        <section className="music-teaser py-5">
            <div className="container">
                <div className="section-header d-flex justify-content-between align-items-end mb-5">
                    <div>
                        <div className="data-tag text-green mono">[ DISCOGRAPHY.EXE ]</div>
                        <h2 className="display-title text-white">AUDIO_FILES</h2>
                    </div>
                    <div className="system-line d-none d-md-block"></div>
                </div>

                <div className="row g-4 mb-5">
                    {albums.map((album, idx) => (
                        <div className="col-md-4" key={idx}>
                            <div className="album-module" onClick={() => handleDecrypt(album)}>
                                <div className="album-image-wrapper">
                                    <img src={album.imgSrc} alt={album.title} className="album-img" />
                                    <div className="album-overlay">
                                        <div className="glitch-text">DECRYPT_FILE</div>
                                    </div>
                                    <div className="album-id-tag">{album.id}</div>
                                </div>
                                <div className="album-info mt-3">
                                    <h3 className="album-title text-white">{album.title}</h3>
                                    <p className="album-year mono text-muted">{album.year} // SYSTEM_ENTRY</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Button
                        variant="outline-green"
                        className="matrix-btn w-100 py-3"
                        onClick={() => navigate('/music')}
                    >
                        ACCESS_COMPLETE_DATABASE
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default MusicTeaser;