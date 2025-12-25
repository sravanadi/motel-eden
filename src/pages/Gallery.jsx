import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
    const [filter, setFilter] = useState('ALL');

    const images = [
        { title: "The Arrival", category: "EXTERIOR", src: "https://images.unsplash.com/photo-1542401886-65d6c61db217?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", size: "large", span: 2 },
        { title: "Neon Suite", category: "ROOMS", src: "https://images.unsplash.com/photo-1512918760532-3c50f8bd08b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", size: "tall", span: 1 },
        { title: "Infinity Pool", category: "EXTERIOR", src: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", size: "normal", span: 1 },
        { title: "The Lounge", category: "DINING", src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", size: "normal", span: 1 },
        { title: "Surrounding Dunes", category: "EXTERIOR", src: "https://images.unsplash.com/photo-1614730341194-75c60740a270?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", size: "wide", span: 2 },
        { title: "Spa Bath", category: "ROOMS", src: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", size: "normal", span: 1 },
    ];

    const filteredImages = filter === 'ALL' ? images : images.filter(img => img.category === filter);

    return (
        <div className="page-container gallery-page">
            <div className="text-center gallery-header">
                <h1 className="page-title">Visual <span className="text-primary">Archive</span></h1>
                <p className="page-subtitle">Immerse yourself in the stillness of the dunes and the pulse of the neon.</p>

                <div className="filter-tabs">
                    {['ALL', 'ROOMS', 'EXTERIOR', 'DINING'].map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="gallery-grid container">
                {filteredImages.map((img, index) => (
                    <div key={index} className={`gallery-item item-${img.size}`}>
                        <img src={img.src} alt={img.title} />
                        <div className="gallery-overlay">
                            <span className="gallery-cat">{img.category}</span>
                            <h3>{img.title}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center cta-section">
                <h2 className="cta-title">Seen Enough?</h2>
                <button className="btn btn-primary">Book Your Stay</button>
            </div>
        </div>
    );
};

export default Gallery;
