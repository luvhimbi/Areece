import { type FC, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './NotFound.css';

const NotFound: FC = () => {
    const location = useLocation();
    const [glitchText, setGlitchText] = useState('404');

    // Subtle "digital corruption" effect on the error code
    useEffect(() => {
        const chars = '0147';
        const interval = setInterval(() => {
            if (Math.random() > 0.9) {
                setGlitchText(chars[Math.floor(Math.random() * chars.length)] + '04');
                setTimeout(() => setGlitchText('404'), 100);
            }
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="not-found-page">
            <div className="scanline"></div>
            <div className="error-container">
                <h1 className="error-code glitch" data-text={glitchText}>
                    {glitchText}
                </h1>

                <div className="error-terminal mono">
                    <div className="terminal-header">
                        <span className="dot"></span>
                        <span className="dot"></span>
                        <span className="dot"></span>
                        <span className="ms-2 small opacity-50">CRITICAL_EXCEPTION_LOG</span>
                    </div>

                    <div className="terminal-body p-3">
                        <p className="text-danger mb-1">[ ERROR: SIGNAL_LOST ]</p>
                        <p className="text-muted mb-1">
                            {"> "} REQUESTED_NODE: <span className="text-white">{location.pathname}</span>
                        </p>
                        <p className="text-muted mb-1">{"> "} STATUS: UNAUTHORIZED_ENTRY_POINT</p>
                        <p className="text-muted mb-3">{"> "} LOCATION: VOID_SPACE_0x004</p>

                        <div className="typing-text text-green">
                            RE-ROUTING_TO_SAFE_ZONE...
                        </div>
                    </div>
                </div>

                <Link to="/" className="btn-matrix mt-5 text-decoration-none">
                    <span className="btn-inner">
                        {"> "} RE-INITIALIZE_CONNECTION
                    </span>
                </Link>
            </div>
            <div className="vignette"></div>
        </div>
    );
};

export default NotFound;