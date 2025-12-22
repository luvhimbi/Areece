import { useState, type FC } from 'react';
import './ChoiceToggle.css';

const ChoiceToggle: FC = () => {
    const [choice, setChoice] = useState<'none' | 'blue' | 'red'>('none');

    const tracks = {
        blue: [
            { title: "Meanwhile in Honeydew", era: "2017", vibe: "Mainstream Simulation" },
            { title: "Mgani", era: "2016", vibe: "Radio Protocol" },
            { title: "Hustlers", era: "2021", vibe: "Melodic Loop" }
        ],
        red: [
            { title: "Mark 15:34", era: "2021", vibe: "Raw Reality" },
            { title: "God Laughs", era: "2023", vibe: "System Truth" },
            { title: "Selfish [Exp 2]", era: "2019", vibe: "Independent Code" }
        ]
    };

    return (
        <section className={`choice-section ${choice}`}>
            <div className="container text-center py-4"> {/* Reduced from py-5 */}
                <h2 className="matrix-title mb-4">CHOOSE_YOUR_FREQUENCY</h2> {/* Reduced from mb-5 */}

                <div className="pill-container d-flex justify-content-center gap-5 mb-4"> {/* Reduced from mb-5 */}
                    <div className="pill-box" onClick={() => setChoice('blue')}>
                        <div className="pill blue-pill"></div>
                        <span className="pill-label">STAY_IN_SIMULATION</span>
                    </div>

                    <div className="pill-box" onClick={() => setChoice('red')}>
                        <div className="pill red-pill"></div>
                        <span className="pill-label">WAKE_UP</span>
                    </div>
                </div>

                {choice !== 'none' && (
                    <div className="data-display fade-in">
                        <div className="status-line mb-3"> {/* Reduced from mb-4 */}
                            [ STATUS: {choice === 'red' ? 'DECRYPTING_REALITY' : 'MAINTAINING_VIBE'} ]
                        </div>
                        <div className="row justify-content-center g-3"> {/* Added g-3 to tighten card spacing */}
                            {tracks[choice].map((track, i) => (
                                <div key={i} className="col-md-4 mb-2"> {/* Reduced from mb-3 */}
                                    <div className={`track-card ${choice}`}>
                                        <div className="track-id">TRK_0{i+1}</div>
                                        <h4 className="m-0" style={{ fontSize: '1.1rem' }}>{track.title}</h4>
                                        <div className="track-meta">{track.vibe} // {track.era}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="reset-btn mt-3" onClick={() => setChoice('none')}> {/* Reduced from mt-4 */}
                            REBOOT_SYSTEM
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ChoiceToggle;