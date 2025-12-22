import { type FC, useRef } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import './Hero.css';

interface HeroProps {
    choice?: "blue" | "red" | "none" | null;
}

const Hero: FC<HeroProps> = ({ choice = 'none' }) => {
    // Reference to the audio file
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const playGlitch = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = 0; // Reset to start
            audioRef.current.volume = 0.2; // Keep it subtle
            audioRef.current.play().catch(() => {
                // Browsers block audio until first user interaction
                console.log("Audio blocked by browser policy");
            });
        }
    };

    return (
        <section className={`hero-section ${choice}`}>
            {/* Hidden Audio Element */}
            <audio ref={audioRef} src="/sounds/glitch.mp3" preload="auto" />

            <div className="hero-bg-overlay"></div>
            <div className="matrix-scanline"></div>

            <div className="hero-content container">
                <div className={`system-status mono ${choice}`}>
                    <span className="dot blink"></span>
                    NODE: {choice === 'red' ? 'REVENGE_CLUB' : 'PTA_WEST'}
                </div>

                <h1 className="hero-title">A-REECE: THE ENTITY</h1>

                <p className="hero-subtitle mono">
                    "I’m just a lyricist within the matrix, hacking the industry one verse at a time."
                </p>

                <div className="hero-button-group">
                    <Link to="/music" onMouseEnter={playGlitch}>
                        <Button variant="outline-matrix" className="matrix-btn">
                            VIEW_DISCOGRAPHY
                        </Button>
                    </Link>
                    <Link to="/archive">
                        <Button variant="link-white" className="sub-btn">
                            ACCESS_ARCHIVES
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="scroll-indicator mono">SCROLL_TO_DESCEND</div>
        </section>
    );
};

export default Hero;