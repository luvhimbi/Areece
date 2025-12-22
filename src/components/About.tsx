import { type FC } from 'react';
import Button from './Button';
import './About.css';
import {Link} from "react-router-dom";

const About: FC = () => {
    return (
        <section className="about-section py-5">
            <div className="container">
                <div className="row align-items-center">
                    {/* Image with Glitch Effect Frame */}
                    <div className="col-md-5 mb-4 mb-md-0">
                        <div className="about-image-container">
                            <div className="glitch-overlay"></div>
                            <img
                                src="assets/pic8.jpg"
                                alt="AREECE_PROFILE"
                                className="img-fluid areece-img"
                            />
                            <div className="frame-corner top-left"></div>
                            <div className="frame-corner bottom-right"></div>
                        </div>
                    </div>

                    {/* Text as Decrypted Data */}
                    <div className="col-md-7 ps-md-5">
                        <div className="data-tag">[ SUBJECT: LEHLOGONOLO MATABOGE ]</div>
                        <h2 className="about-title mb-4">THE_LYRICIST_LEVEL</h2>

                        <div className="about-text-container">
                            <p className="about-text">
                                <span className="text-green"></span> Independent by choice. A-Reece exists outside the traditional industry architecture. Known to his cult-like following as "The Boy Doing Things," he has successfully hacked the South African music system.
                            </p>
                            <p className="about-text">
                                <span className="text-green"></span> His frequency is built on high-level lyricism and raw transparency. In a world of digital noise, he remains the ghost in the machine—silent until the music speaks.
                            </p>
                        </div>

                        <div className="mt-4">
                            <Link to="/archive" style={{ textDecoration: 'none' }}>
                                <Button variant="outline-green" className="matrix-btn">
                                    ACCESS_FULL_ARCHIVE
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;