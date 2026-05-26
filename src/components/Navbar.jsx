
import { useState } from "react";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <nav className="navbar">
            <h2 className="logo">Gabriel Nieva</h2>

            <div className="menu-icon" onClick={() => setOpen(!open)}>
                ☰
            </div>

            <ul className={`nav-links ${open ? "active" : ""}`}>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;