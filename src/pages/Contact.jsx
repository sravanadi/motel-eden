import React from 'react';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="page-container contact-page">
            <div className="container grid-contact">
                {/* Contact Info */}
                <div className="contact-info">
                    <div className="header-block">
                        <h1 className="page-title text-left">Get In <span className="text-primary">Touch</span></h1>
                        <p className="contact-intro">
                            Have questions about your upcoming stay in the desert?
                            Reach out to our concierge team. We are here to ensure your oasis experience is seamless.
                        </p>
                    </div>

                    <div className="contact-cards">
                        <div className="contact-card">
                            <div className="icon-circle"><MapPin size={24} /></div>
                            <div>
                                <h5>Visit Us</h5>
                                <p>101 Mirage Blvd, Dune Sector 7<br />Mojave Desert, CA 92277</p>
                            </div>
                        </div>

                        <div className="contact-card">
                            <div className="icon-circle"><Phone size={24} /></div>
                            <div>
                                <h5>Call Us</h5>
                                <p>+1 (555) 902-1043<br />Mon-Sun, 24/7 Concierge</p>
                            </div>
                        </div>

                        <div className="contact-card">
                            <div className="icon-circle"><Mail size={24} /></div>
                            <div>
                                <h5>Email Us</h5>
                                <p>reservations@moteleden.com<br />support@moteleden.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="mini-map">
                        <div className="map-overlay">
                            <span>View larger map</span>
                        </div>
                        <img
                            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Map Preview"
                        />
                        <div className="map-coords">LAT: 33.7644 N | LNG: 116.0372 W</div>
                    </div>
                </div>

                {/* Message Form */}
                <div className="contact-form-wrapper">
                    <div className="form-card">
                        <h3>Send a Message</h3>
                        <form>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input type="text" placeholder="Jane" />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input type="text" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Email Address</label>
                                <div className="input-with-icon">
                                    <input type="email" placeholder="jane@example.com" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Subject</label>
                                <select>
                                    <option>General Inquiry</option>
                                    <option>Reservations</option>
                                    <option>Events</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Message</label>
                                <textarea rows="5" placeholder="How can we help you?"></textarea>
                            </div>

                            <div className="form-footer">
                                <button type="button" className="btn btn-submit">
                                    Send Message <ArrowRight size={16} />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
