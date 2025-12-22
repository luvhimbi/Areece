import { type FC } from 'react';
import MatrixRain from './MatrixRain';
import ChoiceToggle from "./ChoiceToggle";
import './Archive.css';

const Archive: FC = () => {
    const milestones = [
        { year: "2015", event: "INITIAL_ENTRY", desc: "Signed to Ambitiouz Entertainment. The industry architecture detects a new anomaly." },
        { year: "2016", event: "PARADISE_PROTOCOL", desc: "Debut album 'Paradise' tops charts. System-wide recognition achieved." },
        { year: "2017", event: "THE_GREAT_ESCAPE", desc: "Independence declared. Cut ties with the major label to hack the game alone." },
        { year: "2018", event: "L3_VIBRATIONS", desc: "Released 'From Me to You & Only You'. Established the 'RubberBandGang' network." },
        { year: "2019", event: "RE_FORMATION", desc: "Formed 'The Wrecking Crew'. A collaborative strike on the mainstream charts." },
        { year: "2020", event: "S_YEARS_SYNC", desc: "Released 'Santi'. Experimental frequencies released to test the audience's evolution." },
        { year: "2021", event: "TTTM_LOGS", desc: "Released 'Today's Tragedy, Tomorrow's Memory'. Deeply encrypted lyrical content." },
        { year: "2022", event: "DEADLINES_DROP", desc: "Released 'Deadlines: Free P2'. Patch notes for the upcoming major system update." },
        { year: "2023", event: "P2_REVENGE", desc: "The Big Hearted Bad Guy protocol initiated. Cultural dominance restored." },
        { year: "2024", event: "GLOBAL_UPLINK", desc: "International collaborations and European tour. Exporting the sound to external servers." },
        { year: "2025", event: "CURRENT_STATE", desc: "Business As Usual. The ghost in the machine continues to operate outside the simulation." }
    ];

    return (
        <div className="archive-page-full">
            {/* Background Animation */}
            <MatrixRain />

            <div className="container py-5 content-wrapper">
                {/* HEADER SECTION */}
                <div className="dossier-header mb-5">
                    <div className="row align-items-end">
                        <div className="col-md-8">
                            <h1 className="dossier-id">SUBJECT: A-REECE // 010197</h1>
                            <p className="text-green mono">CLASSIFICATION: APEX_LYRICIST</p>
                        </div>
                        <div className="col-md-4 text-md-end">
                            <div className="scan-status mono">DECRYPTING_BIO... 100%</div>
                        </div>
                    </div>
                </div>

                <div className="row g-5">
                    {/* LEFT COLUMN: THE BIOGRAPHY & TIMELINE */}
                    <div className="col-lg-7">
                        <section className="archive-bio mb-5">
                            <h3 className="section-tag">[ CORE_IDENTITY ]</h3>
                            <p className="bio-text">
                                Lehlogonolo Ronald Mataboge, known to the simulation as <span className="text-white fw-bold">A-Reece</span>,
                                is a South African rapper and producer. Unlike those who follow the industry’s
                                programmed path, Reece opted for the <span className="text-green">Red Pill</span> early in his career.
                            </p>
                            <p className="bio-text">
                                After breaking free from label constraints in 2017, he became the leader of his own movement.
                                His music is characterized by high-density wordplay, introspective narratives, and a
                                rejection of mainstream commercial formulas.
                            </p>
                        </section>

                        <section className="timeline-section mb-5">
                            <h3 className="section-tag">[ SYSTEM_HISTORY ]</h3>
                            <div className="timeline-container">
                                {milestones.map((m, i) => (
                                    <div className="timeline-item" key={i}>
                                        <div className="time-year">{m.year}</div>
                                        <div className="time-content">
                                            <h5 className="event-name">{m.event}</h5>
                                            <p className="event-desc">{m.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* RIGHT COLUMN: SYSTEM STATS */}
                    <div className="col-lg-5">
                        <div className="sticky-top" style={{ top: '100px' }}>
                            <div className="stats-box p-4">
                                <h3 className="section-tag mb-4">SYSTEM_SPECS</h3>
                                <div className="stat-row">
                                    <span className="stat-label">GENRE</span>
                                    <span className="stat-value text-white">HIP-HOP / NOIR</span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">AFFILIATION</span>
                                    <span className="stat-value text-white">REVENGE CLUB RECORDS</span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">FREQUENCY</span>
                                    <span className="stat-value text-white">INDEPENDENT</span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">POWER_LEVEL</span>
                                    <div className="power-bar">
                                        <div className="fill" style={{ width: '98%' }}></div>
                                    </div>
                                </div>

                                <div className="matrix-quote mt-5">
                                    <p>"I'm not part of the game. I'm the one who designed the level."</p>
                                    <span className="quote-author mono text-green">- REECE</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FULL WIDTH INTERACTIVE SECTION */}
                <div className="row mt-5">
                    <div className="col-12">
                        <hr className="matrix-hr mb-5" />
                        <ChoiceToggle />
                    </div>
                </div>
            </div>

            {/* TERMINAL FOOTER */}
            <div className="terminal-footer mt-5 p-4 border-top border-dark">
                <div className="container mono text-green">
                    <p className="mb-1">{" > "} SYSTEM_LOG: A-Reece is currently operating outside the Major Label Frequency.</p>
                    <p className="mb-1">{" > "} REVENGE_CLUB_RECORDS: ACTIVE</p>
                    <p className="blink">{" > "} LISTENING_FOR_NEW_CODE_..._</p>
                </div>
            </div>
        </div>
    );
};

export default Archive;