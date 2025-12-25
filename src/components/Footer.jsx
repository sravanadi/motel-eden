import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="container footer-content">
                <p className="copyright">© 2045 Motel Eden. All rights reserved.</p>
                <div className="footer-links">
                    <a href="#">Privacy</a>
                    <a href="#">Terms</a>
                    <a href="#">Credits</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
