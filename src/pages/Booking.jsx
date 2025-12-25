import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Wifi, Wind, Maximize, CreditCard, Check, Lock, ChevronLeft, ChevronRight } from 'lucide-react';
import './Booking.css';

const Booking = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [dateRange, setDateRange] = useState({ start: '', end: '' });

    // Steps Configuration
    const steps = [
        { id: 1, label: 'Dates' },
        { id: 2, label: 'Rooms' },
        { id: 3, label: 'Details' },
        { id: 4, label: 'Payment' }
    ];

    // Mock Data
    const rooms = [
        {
            id: 'mirage',
            name: 'The Mirage Suite',
            price: 150,
            image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            features: ['Free WiFi', 'King Bed', 'AC', 'Balcony'],
            desc: 'Experience luxury in our most spacious suite featuring a king-sized bed, panoramic desert views, and a private balcony for star-gazing.'
        },
        {
            id: 'oasis',
            name: 'The Oasis Twin',
            price: 120,
            image: 'https://images.unsplash.com/photo-1512918760532-3c50f8bd08b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            features: ['Free WiFi', '2 Queen Beds', 'Pool View'],
            desc: 'Perfect for friends or families. Two queen beds with direct access to the pool area and patio seating.'
        }
    ];

    // Helper to move steps
    const nextStep = () => {
        if (currentStep < 4) setCurrentStep(currentStep + 1);
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const handleBook = () => {
        // Navigate to success page
        navigate('/booking-success');
    };

    // Render Step Content
    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="step-content">
                        <h2 className="step-title">Select Dates</h2>
                        <div className="date-selector-wrapper">
                            {/* Simplified Date Inputs for Prototype */}
                            <div className="form-group-row">
                                <div className="form-group">
                                    <label>Check-in</label>
                                    <input
                                        type="date"
                                        className="date-input"
                                        value={dateRange.start}
                                        onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Check-out</label>
                                    <input
                                        type="date"
                                        className="date-input"
                                        value={dateRange.end}
                                        onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="calendar-visual-placeholder">
                                {/* Visual calendar placeholder to match design aesthetic */}
                                <div className="cal-header">
                                    <span>November 2024</span>
                                    <span>December 2024</span>
                                </div>
                                <div className="cal-grid-mock">
                                    {/* Just visual lines to simulate the look */}
                                </div>
                            </div>
                        </div>

                        <div className="step-actions right">
                            <button className="btn-next" onClick={nextStep}>Search Rooms <ChevronRight size={16} /></button>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="step-content">
                        <h2 className="step-title">Available Rooms</h2>
                        <div className="rooms-list">
                            {rooms.map(room => (
                                <div key={room.id} className={`room-card ${selectedRoom?.id === room.id ? 'selected' : ''}`}>
                                    <div className="room-img">
                                        <img src={room.image} alt={room.name} />
                                        {room.id === 'mirage' && <span className="tag-left">Only 2 left</span>}
                                    </div>
                                    <div className="room-info">
                                        <div className="room-header-flex">
                                            <h3>{room.name}</h3>
                                            <div className="stars">★★★★★</div>
                                        </div>
                                        <p className="room-desc">{room.desc}</p>
                                        <div className="room-features">
                                            {room.features.map((f, i) => <span key={i} className="feature-pill">{f}</span>)}
                                        </div>
                                        <div className="room-footer-flex">
                                            <div className="price"><strong>${room.price}</strong> /night</div>
                                            <button
                                                className={`btn-select ${selectedRoom?.id === room.id ? 'active' : ''}`}
                                                onClick={() => setSelectedRoom(room)}
                                            >
                                                {selectedRoom?.id === room.id ? 'Selected' : 'Select'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="step-actions">
                            <button className="btn-back" onClick={prevStep}><ChevronLeft size={16} /> Back</button>
                            <button className="btn-next" onClick={nextStep} disabled={!selectedRoom}>Next Step <ChevronRight size={16} /></button>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="step-content">
                        <h2 className="step-title">Guest Details</h2>
                        <form className="guest-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>First Name</label>
                                    <input type="text" placeholder="John" />
                                </div>
                                <div className="form-group">
                                    <label>Last Name</label>
                                    <input type="text" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input type="email" placeholder="john.doe@example.com" />
                            </div>
                            <div className="form-group">
                                <label>Phone Number</label>
                                <input type="tel" placeholder="+1 (555) 000-0000" />
                            </div>
                        </form>
                        <div className="step-actions">
                            <button className="btn-back" onClick={prevStep}><ChevronLeft size={16} /> Back</button>
                            <button className="btn-next" onClick={nextStep}>To Payment <ChevronRight size={16} /></button>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="step-content">
                        <h2 className="step-title">Payment Method</h2>

                        <div className="payment-card-visual">
                            <div className="visa-logo">VISA</div>
                            <div className="card-chip"></div>
                            <div className="card-number">•••• •••• •••• 4242</div>
                            <div className="card-meta">
                                <span>JOHN DOE</span>
                                <span>12/25</span>
                            </div>
                        </div>

                        <form className="payment-form">
                            <div className="form-group">
                                <label>Card Number</label>
                                <input type="text" placeholder="0000 0000 0000 0000" />
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Expiry Date</label>
                                    <input type="text" placeholder="MM/YY" />
                                </div>
                                <div className="form-group">
                                    <label>CVV</label>
                                    <input type="text" placeholder="123" />
                                </div>
                            </div>
                        </form>

                        <div className="step-actions">
                            <button className="btn-back" onClick={prevStep}><ChevronLeft size={16} /> Back</button>
                            {/* Final Book Button rendered in sidebar summary for mobile, but here for desktop flow */}
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    return (
        <div className="booking-page">
            <div className="booking-container text-dark">
                <div className="booking-header">
                    <h1 className="booking-h1">Start your stay <span className="text-primary-dark">at Eden</span></h1>
                    <p className="booking-sub">Secure your sanctuary in the desert. Complete the steps below to confirm your reservation.</p>
                </div>

                <div className="steps-indicator">
                    {steps.map((step) => (
                        <div key={step.id} className={`step-item ${currentStep === step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}>
                            <div className="step-label">STEP {step.id}</div>
                            <div className="step-name">{step.label}</div>
                        </div>
                    ))}
                </div>

                <div className="booking-grid">
                    <div className="main-booking-area">
                        {renderStepContent()}
                    </div>

                    <div className="booking-sidebar">
                        <div className="summary-card">
                            <h3>Booking Summary</h3>

                            <div className="summary-row">
                                <div className="icon-box"><Calendar size={16} /></div>
                                <div>
                                    <div className="summary-label">CHECK-IN / CHECK-OUT</div>
                                    <div className="summary-val">{dateRange.start || 'Select Date'} – {dateRange.end || 'Select Date'}</div>
                                    <div className="summary-sub">2 Nights</div>
                                </div>
                            </div>

                            <div className="summary-row">
                                <div className="icon-box"><Users size={16} /></div>
                                <div>
                                    <div className="summary-label">SELECTED ROOM</div>
                                    <div className="summary-val">{selectedRoom ? selectedRoom.name : 'Select Room'}</div>
                                    <div className="summary-sub">2 Guests</div>
                                </div>
                            </div>

                            <div className="divider"></div>

                            <div className="cost-row">
                                <span>$150 x 2 nights</span>
                                <span>$300.00</span>
                            </div>
                            <div className="cost-row">
                                <span>Taxes & Fees (10%)</span>
                                <span>$30.00</span>
                            </div>

                            <div className="total-row">
                                <span>Total</span>
                                <span className="total-price">$330.00</span>
                            </div>

                            {currentStep === 4 && (
                                <button className="btn-confirm-booking" onClick={handleBook}>
                                    Confirm Booking
                                </button>
                            )}
                            {currentStep === 4 && (
                                <div className="secure-badge">
                                    <Lock size={12} /> Secure Payment
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
