import React from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import "./Footer.css";

const Footer = ({ name = "Soumya Mapara", email = "soumyamapara0@gmail.com" }) => {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-left">
                    <div className="footer-name">{name}</div>
                    <div className="footer-copy">
                        © {year} {name}. All rights reserved.
                    </div>
                </div>

                <nav className="footer-nav" aria-label="Footer Navigation">
                    <a href={`mailto:${email}`} className="footer-link">Email</a>
                </nav>

                <div className="footer-socials">
                    <a href="https://github.com/Soumya-Mapara" target="_blank"  className="icon-btn">
                        <FaGithub />
                    </a>
                    <a href="https://www.linkedin.com/in/soumya-mapara/" target="_blank" className="icon-btn">
                        <FaLinkedin />
                    </a>
                   
                </div>
            </div>
        </footer>
    );
};

export default Footer;
