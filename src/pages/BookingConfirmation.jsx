import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Calendar, Share, Printer } from 'lucide-react';
import './BookingConfirmation.css';

const BookingConfirmation = () => {
    return (
        <div className="confirmation-page">
            <div className="conf-container">
                <div className="success-icon-wrapper">
                    <div className="success-icon">
                        <Check size={40} />
                    </div>
                </div>

                <div className="conf-header text-center">
                    <h1>Booking Confirmed</h1>
                    <p>You're checked in, Alex. We've sent a detailed receipt and access code to alex.doe@example.com.</p>
                </div>

                <div className="ref-banner">
                    <span className="ref-label">REFERENCE NO:</span>
                    <span className="ref-code">#EDEN-2024-X9</span>
                    <button className="btn-copy">Copy</button>
                </div>

                <div className="ticket-card">
                    <div className="ticket-image">
                        <img src="https://images.unsplash.com/photo-1512918760532-3c50f8bd08b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Room" />
                        <span className="badge-premium">PREMIUM</span>
                    </div>
                    <div className="ticket-details">
                        <div className="ticket-top-row">
                            <div>
                                <h2>The Neon Suite</h2>
                                <p className="ticket-sub">Desert View • King Bed • Jacuzzi</p>
                            </div>
                            <div className="text-right">
                                <span className="total-paid-label">Total Paid</span>
                                <div className="total-paid-amount">$450.00</div>
                            </div>
                        </div>

                        <div className="ticket-grid">
                            <div className="ticket-info-group">
                                <label>CHECK-IN</label>
                                <div className="info-val">Nov 12, 2024</div>
                                <div className="info-sub">3:00 PM</div>
                            </div>
                            <div className="ticket-info-group">
                                <label>CHECK-OUT</label>
                                <div className="info-val">Nov 14, 2024</div>
                                <div className="info-sub">11:00 AM</div>
                            </div>
                            <div className="ticket-info-group">
                                <label>GUEST</label>
                                <div className="info-val">Alex Doe</div>
                            </div>
                            <div className="ticket-info-group">
                                <label>PAYMENT</label>
                                <div className="info-val">Visa •••• 4242</div>
                            </div>
                        </div>

                        <div className="ticket-extras">
                            <span className="extra-tag">Included</span>
                            <span className="extra-tag dark">Spot #42</span>
                        </div>
                    </div>
                </div>

                <div className="action-buttons">
                    <button className="btn-action"><Printer size={16} /> Print Receipt</button>
                    <button className="btn-action"><Calendar size={16} /> Add to Calendar</button>
                    <button className="btn-action"><Share size={16} /> Share</button>
                    <Link to="/" className="btn-primary-blue">Return to Lobby</Link>
                </div>
            </div>
        </div>
    );
};

export default BookingConfirmation;
