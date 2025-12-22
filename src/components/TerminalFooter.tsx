import { type FC } from 'react';
import './TerminalFooter.css';

const TerminalFooter: FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="terminal-footer border-top border-dark py-5">
            <div className="container">
                <div className="row gy-4">
                    {/* LEFT: SYSTEM INFO */}
                    <div className="col-lg-4">
                        <div className="footer-brand mb-3">
                            <span className="text-white fw-bold">REVENGE_CLUB</span>
                            <span className="text-green">.OS</span>
                        </div>
                        <p className="footer-meta x-small mono">
                            VERSION: 2.0.25_STABLE<br />
                            ENCRYPTION: ACTIVE<br />
                            STATUS: OPERATING_OUTSIDE_SIMULATION
                        </p>
                    </div>

                    {/* CENTER: DIRECTORY */}
                    <div className="col-lg-4 text-center">
                        <div className="footer-links d-flex justify-content-center gap-4 mono x-small">
                            <a href="/archive" className="f-link">ARCHIVE</a>
                            <a href="/music" className="f-link">DISCOGRAPHY</a>
                        </div>
                        <div className="social-nodes mt-4">
                            <span className="text-muted x-small me-3">UPLINK:</span>
                            <a
                                href="https://x.com/reece_youngking?lang=en"
                                className="node-icon"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                TW
                            </a>

                            <a href="https://www.instagram.com/theboydoingthings/?hl=en"    target="_blank"
                               rel="noopener noreferrer" className="node-icon">IG</a>
                            <a href="https://www.youtube.com/channel/UCiyBejwcGoF2ExVesE5riQA"    target="_blank"
                               rel="noopener noreferrer" className="node-icon">YT</a>
                        </div>
                    </div>

                    {/* RIGHT: COMMAND TERMINAL */}
                    <div className="col-lg-4 text-lg-end">
                        <div className="terminal-prompt x-small mono">
                            <div className="text-green">{"> "} LOG_OUT --FORCE</div>
                            <div className="text-muted">{"> "} SESSION_RESTRICTED</div>
                            <div className="blink mt-2">{"> "} _</div>
                        </div>
                    </div>
                </div>

                <div className="row mt-5">
                    <div className="col-12">
                        <div className="disclaimer-box p-4 border border-green text-center">
                            <h5 className="mono text-green mb-2">[ LEGAL_PROTOCOL_NOTICE ]</h5>
                            <p className="mono small text-light mb-0">
                                THIS IS A NON-COMMERCIAL FAN-MADE PROJECT. I HAVE NO OFFICIAL ASSOCIATION WITH
                                <span className="text-green"> A-REECE</span>, <span className="text-green">REVENGE CLUB RECORDS</span>,
                                OR ANY RELATED ENTITIES. THIS INTERFACE WAS ENGINEERED SOLELY OUT OF
                                GENUINE LOVE AND APPRECIATION FOR HIS MUSIC AND ARTISTRY.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row mt-3">
                    <div className="col-12 text-center pt-2">
                        <p className="copyright mono x-small text-muted mb-0">
                            &copy; {currentYear} // FAN_MADE_EXPERIENCE // ALL_RIGHTS_ENCRYPTED.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default TerminalFooter;