import { useState, useEffect, type FC } from 'react';
import './GlobalLoader.css';

const GlobalLoader: FC<{ onFinished: () => void }> = ({ onFinished }) => {
    const [progress, setProgress] = useState(0);
    const [logHistory, setLogHistory] = useState<string[]>(["INITIALIZING_BOOT_SEQUENCE"]);

    const lines = [
        "ESTABLISHING_UPLINK...",
        "DECRYPTING_PTA_WEST_NODE...",
        "LOADING_REVENGE_CLUB_PROTOCOLS...",
        "BYPASSING_MAJOR_LABEL_FIREWALLS...",
        "SYNCHRONIZING_SLIME_NETWORK...",
        "SIMULATION_READY."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                const next = prev + Math.random() * 12;

                // Calculate which line we should be on
                const lineIndex = Math.floor((next / 100) * lines.length);

                // If we've reached a new threshold, add the next line to history
                setLogHistory(prevHistory => {
                    const currentLine = lines[lineIndex];
                    if (currentLine && prevHistory[prevHistory.length - 1] !== currentLine) {
                        return [...prevHistory, currentLine].slice(-4); // Keep last 4 lines
                    }
                    return prevHistory;
                });

                if (next >= 100) {
                    clearInterval(interval);
                    setTimeout(onFinished, 800);
                    return 100;
                }
                return next;
            });
        }, 120);

        return () => clearInterval(interval);
    }, [onFinished]);

    return (
        <div className="global-loader">
            <div className="loader-content">
                <div className="terminal-box">
                    {/* Log History */}
                    <div className="log-container mono">
                        {logHistory.map((line, i) => (
                            <div key={i} className={`log-entry ${i === logHistory.length - 1 ? 'active' : 'dim'}`}>
                                <span className="text-green">{i === logHistory.length - 1 ? "> " : "  "}</span>
                                {line}
                            </div>
                        ))}
                    </div>

                    {/* Visual Progress */}
                    <div className="progress-wrapper mt-3">
                        <div className="progress-container">
                            <div className="progress-bar" style={{ width: `${progress}%` }}>
                                <div className="bar-glow"></div>
                            </div>
                        </div>
                        <div className="percentage-box mono">
                            <span className="scanline-text">{Math.floor(progress)}%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GlobalLoader;