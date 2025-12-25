import React from 'react';
import { Link } from 'react-router-dom';
import { Bed, Utensils, Award, Search } from 'lucide-react';
import './Home.css';
import ThreeScene from '../components/ThreeScene';

const Home = () => {
    return (
        <div className="home-container">
            {/* Hero Image Card */}
            <div className="hero-card">
                <ThreeScene />
                <div className="weather-effects"></div>

                {/* Floating Navigation Icons */}
                <div className="floating-nav">
                    <button className="nav-item">
                        <Bed size={28} strokeWidth={1.5} />
                        <span>Rooms</span>
                    </button>
                    <button className="nav-item">
                        <Utensils size={28} strokeWidth={1.5} />
                        <span>Dining</span>
                    </button>
                    <button className="nav-item">
                        <Award size={28} strokeWidth={1.5} />
                        <span>Amenities</span>
                    </button>
                    <button className="nav-item">
                        <Search size={28} strokeWidth={1.5} />
                        <span>Explore</span>
                    </button>
                </div>
            </div>

            {/* Bottom Content Detail */}
            <div className="home-footer-content container">
                <div className="brand-intro">
                    <h1 className="main-logo-text">
                        MOTEL EDEN <span className="hyphen">-</span> YOUR DESERT OASIS
                    </h1>
                    <p className="intro-desc">
                        Experience next-gen hospitality with immersive comfort. Where retro-futurism meets the serenity of the dunes.
                    </p>
                </div>

                <div className="action-area">
                    <Link to="/booking" className="btn-black-pill">BOOK NOW</Link>
                </div>
            </div>

            <div className="decorative-star"></div>
        </div>
    );
};

export default Home;
