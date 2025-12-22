import { type FC } from 'react';
import { Navbar as BsNavbar, Container, Nav } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar: FC = () => {
    return (
        <BsNavbar expand="lg" variant="dark" fixed="top" className="areece-navbar">
            <Container>
                <BsNavbar.Brand as={NavLink} to="/" className="areece-brand">
                    A-REECE<span className="cursor">_</span>
                </BsNavbar.Brand>

                <BsNavbar.Toggle aria-controls="basic-navbar-nav" />

                <BsNavbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto areece-links">
                        <Nav.Link as={NavLink} to="/" className="matrix-link">
                            <span className="link-num">01</span> [ ROOT ]
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/archive" className="matrix-link">
                            <span className="link-num">02</span> [ ARCHIVES ]
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/music" className="matrix-link">
                            <span className="link-num">03</span> [ DISCOGRAPHY ]
                        </Nav.Link>

                    </Nav>
                </BsNavbar.Collapse>
            </Container>
        </BsNavbar>
    );
};

export default Navbar;