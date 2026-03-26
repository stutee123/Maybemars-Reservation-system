import React, { useState, useEffect, useRef } from 'react';

const roomsData = {
    bunker: {
      title: 'BUNKER ROOM',
      description: '1 bed with attached bathroom. Ideal for group or house-style sleeping in bunker setup.',
      images: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop"
      ]
    },
    room1: {
      title: 'ROOM 1',
      description: '1 bed with attached bathroom',
      images: [
        "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop"
      ]
    },
    room2: {
      title: 'ROOM 2',
      description: '1 bed with attached bathroom',
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1595515106909-9bb8522c3e48?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop"
      ]
    }
  };

const API_URL = 'http://localhost:5001/api';

const MaybeMarsReservation = () => {
  const inputStyle = {
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid rgba(0,0,0,0.2)',
    fontSize: '13px'
  };
  
  // Carousel state for each room
  const [currentImages, setCurrentImages] = useState({
    bunker: 0,
    room1: 0,
    room2: 0
  });

  // Authentication state
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'register'
  const [authForm, setAuthForm] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });
  const [authError, setAuthError] = useState('');

  // Reservation form state
  const [selectedRoomKey, setSelectedRoomKey] = useState('bunker');
  const [form, setForm] = useState({
    checkIn: '',
    nights: 1,
    guests: 1,
    notes: ''
  });
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);

  // Check if user is logged in on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      verifyToken(token);
    }
  }, []);

  // Fetch reservations when user is logged in
  useEffect(() => {
    if (user) {
      fetchReservations();
    }
  }, [user]);

  // Auto-slide functionality
  useEffect(() => {
    const intervals = {};
    
    Object.keys(roomsData).forEach(roomKey => {
      intervals[roomKey] = setInterval(() => {
        setCurrentImages(prev => ({
          ...prev,
          [roomKey]: (prev[roomKey] + 1) % roomsData[roomKey].images.length
        }));
      }, 4000); // Change image every 4 seconds
    });

    return () => {
      Object.values(intervals).forEach(interval => clearInterval(interval));
    };
  }, []);

  const verifyToken = async (token) => {
    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else {
        localStorage.removeItem('token');
      }
    } catch (err) {
      console.error('Token verification failed:', err);
      localStorage.removeItem('token');
    }
  };

  const fetchReservations = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;

    try {
      const response = await fetch(`${API_URL}/reservations/my`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setReservations(data);
      }
    } catch (err) {
      console.error('Failed to fetch reservations:', err);
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    setLoading(true);

    try {
      const endpoint = authMode === 'login' ? 'login' : 'register';
      const response = await fetch(`${API_URL}/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(authForm)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        setUser(data.user);
        setShowAuthModal(false);
        setAuthForm({ email: '', password: '', name: '', phone: '' });
      } else {
        setAuthError(data.error || 'Authentication failed');
      }
    } catch (err) {
      setAuthError('Connection error. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setReservations([]);
  };

  const nextImage = (roomKey) => {
    setCurrentImages(prev => ({
      ...prev,
      [roomKey]: (prev[roomKey] + 1) % roomsData[roomKey].images.length
    }));
  };

  const prevImage = (roomKey) => {
    setCurrentImages(prev => ({
      ...prev,
      [roomKey]: prev[roomKey] === 0 ? roomsData[roomKey].images.length - 1 : prev[roomKey] - 1
    }));
  };

  const openReservationForm = (roomKey) => {
    setSelectedRoomKey(roomKey);
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'nights' || name === 'guests' ? Number(value) : value
    }));
  };

  const handleSubmitReservation = async (e) => {
    e.preventDefault();

    if (!user) {
      setShowAuthModal(true);
      setAuthMode('login');
      alert('Please login or register to make a reservation.');
      return;
    }

    if (!form.checkIn) {
      alert('Please select a check-in date.');
      return;
    }

    if (form.nights <= 0 || form.guests <= 0) {
      alert('Nights and guests must be at least 1.');
      return;
    }

    setLoading(true);
    const token = localStorage.getItem('token');
    const room = roomsData[selectedRoomKey];

    try {
      const response = await fetch(`${API_URL}/reservations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          roomKey: selectedRoomKey,
          roomTitle: room.title,
          checkIn: form.checkIn,
          nights: form.nights,
          guests: form.guests,
          notes: form.notes
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert(`Reservation confirmed for ${room.title}!`);
        setForm({
          checkIn: '',
          nights: 1,
          guests: 1,
          notes: ''
        });
        fetchReservations();
      } else {
        alert(data.error || 'Failed to create reservation');
      }
    } catch (err) {
      alert('Connection error. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelReservation = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) {
      return;
    }

    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`${API_URL}/reservations/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchReservations();
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to cancel reservation');
      }
    } catch (err) {
      alert('Error canceling reservation');
    }
  };

  const Carousel = ({ images, currentIndex, roomKey }) => (
    <div style={{
      width: '100%',
      height: '400px',
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: '#fff'
    }}>
      <img 
        src={images[currentIndex]}
        alt={`${roomKey} view ${currentIndex + 1}`}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transition: 'opacity 0.3s ease'
        }}
      />
      
      {/* Navigation buttons */}
      <button
        onClick={() => prevImage(roomKey)}
        style={{
          position: 'absolute',
          left: '10px',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(245, 245, 240, 0.8)',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          cursor: 'pointer',
          fontSize: '18px',
          color: '#6b5b4f',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(10px)'
        }}
      >
        ‹
      </button>
      
      <button
        onClick={() => nextImage(roomKey)}
        style={{
          position: 'absolute',
          right: '10px',
          top: '50%',
          transform: 'translateY(-50%)',
          backgroundColor: 'rgba(245, 245, 240, 0.8)',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          cursor: 'pointer',
          fontSize: '18px',
          color: '#6b5b4f',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(10px)'
        }}
      >
        ›
      </button>

      {/* Dots indicator */}
      <div style={{
        position: 'absolute',
        bottom: '15px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '8px'
      }}>
        {images.map((_, index) => (
          <div
            key={index}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: index === currentIndex ? '#6b5b4f' : 'rgba(107, 91, 79, 0.3)',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onClick={() => setCurrentImages(prev => ({ ...prev, [roomKey]: index }))}
          />
        ))}
      </div>
    </div>
  );

  const RoomSection = ({ roomKey, data, imageLeft = true }) => (
    <div style={{
      display: 'flex',
      minHeight: '60vh',
      backgroundColor: '#f5f5f0',
      fontFamily: 'GT America Mono Regular',
      flexDirection: window.innerWidth <= 768 ? 'column' : (imageLeft ? 'row' : 'row-reverse'),
      gap: '40px',
      padding: '40px',
      alignItems: 'center'
    }}>
      {/* Image Section */}
      <div style={{
        width: window.innerWidth <= 768 ? '100%' : '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          width: '80%',
          maxWidth: '500px'
        }}>
          <Carousel 
            images={data.images}
            currentIndex={currentImages[roomKey]}
            roomKey={roomKey}
          />
        </div>
      </div>

      {/* Text Section */}
      <div style={{
        width: window.innerWidth <= 768 ? '100%' : '50%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 20px'
      }}>
        <h2 style={{
          fontSize: '36px',
          fontWeight: '300',
          color: '#6b5b4f',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginBottom: '20px',
          lineHeight: '1.2'
        }}>
          {data.title}
        </h2>
        
        <p style={{
          fontSize: '13px',
          color: '#6b5b4f',
          lineHeight: '1.6',
          marginBottom: '30px',
          fontWeight: '400',
          letterSpacing: '0.2px',
          textTransform: 'uppercase',
          textAlign: 'justify'
        }}>
          {data.description}
        </p>

        <button
          onClick={() => openReservationForm(roomKey)}
          style={{
            backgroundColor: '#8b7355',
            color: '#f5f5f0',
            border: 'none',
            borderRadius: '25px',
            padding: '12px 30px',
            fontSize: '11px',
            fontWeight: '400',
            letterSpacing: '1px',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: 'GT America Mono Regular',
            transition: 'all 0.3s ease',
            alignSelf: 'flex-start'
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = '#6b5b4f';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = '#8b7355';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Make Reservation
        </button>
      </div>
    </div>
  );

  return (
    <div style={{
      fontFamily: 'GT America Mono Regular',
      backgroundColor: '#f5f5f0',
      minHeight: '100vh'
    }}>
      {/* Navigation */}
          <div style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            fontSize: '11px',
            color: 'black',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            gap: '20px'
          }}>
            <img 
              src="logo.png" 
              alt="Maybe Mars Logo" 
              style={{
                height: '30px',
                width: 'auto'
              }}
            />
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
              <a href="/" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>MAYBE MARS</a>
              <a href="/menu" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>MENU</a>
              <a href="/reservation" style={{ cursor: 'pointer', textDecoration: 'underline', color: 'black' }}>RESERVATION</a>
              <a href="/events" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>LIVE EVENTS</a>
              <a href="/contact" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>CONTACT</a>
              {user ? (
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <span style={{ fontSize: '10px', color: '#6b5b4f' }}>{user.name}</span>
                  <button
                    onClick={handleLogout}
                    style={{
                      backgroundColor: 'transparent',
                      color: '#6b5b4f',
                      border: '1px solid rgba(107, 91, 79, 0.3)',
                      borderRadius: '15px',
                      padding: '5px 15px',
                      fontSize: '10px',
                      textTransform: 'uppercase',
                      cursor: 'pointer'
                    }}
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setAuthMode('login');
                    setShowAuthModal(true);
                  }}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#6b5b4f',
                    border: '1px solid rgba(107, 91, 79, 0.3)',
                    borderRadius: '15px',
                    padding: '5px 15px',
                    fontSize: '10px',
                    textTransform: 'uppercase',
                    cursor: 'pointer'
                  }}
                >
                  Login
                </button>
              )}
            </div>
           
          </div>

      {/* Enhanced Header Section */}
      <div style={{
        minHeight: '80vh',
        backgroundColor: '#f5f5f0',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: '0',
          left: '0',
          right: '0',
          bottom: '0',
          background: `
            radial-gradient(circle at 20% 30%, rgba(107, 91, 79, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(107, 91, 79, 0.02) 0%, transparent 50%)
          `,
          zIndex: 1
        }}></div>

        {/* Main Content */}
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '120px 40px 80px 40px',
          position: 'relative',
          zIndex: 2
        }}>
          <div style={{
            maxWidth: '1200px',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '80px',
            flexDirection: window.innerWidth <= 768 ? 'column' : 'row'
          }}>
            {/* Left Side - Text Content */}
            <div style={{
              flex: 1,
              textAlign: window.innerWidth <= 768 ? 'center' : 'left'
            }}>
              <div style={{
                fontSize: '120px',
                fontWeight: '300',
                color: '#6b5b4f',
                letterSpacing: '6px',
                textTransform: 'uppercase',
                lineHeight: '0.9',
                marginBottom: '40px',
                transform: 'scaleY(1.1)',
                transformOrigin: 'left'
              }}>
                ROOMS
              </div>
              
              <div style={{
                fontSize: '24px',
                fontWeight: '300',
                color: '#6b5b4f',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '60px',
                opacity: 0.8
              }}>
                / RESERVATIONS
              </div>

              {/* Check-in/out Info */}
              <div style={{
                display: 'flex',
                gap: '40px',
                marginBottom: '50px',
                flexDirection: window.innerWidth <= 768 ? 'column' : 'row',
                alignItems: window.innerWidth <= 768 ? 'center' : 'flex-start'
              }}>
                <div style={{
                  padding: '20px 30px',
                  backgroundColor: 'rgba(107, 91, 79, 0.05)',
                  borderRadius: '2px',
                  border: '1px solid rgba(107, 91, 79, 0.1)'
                }}>
                  <div style={{
                    fontSize: '10px',
                    color: '#6b5b4f',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    marginBottom: '5px',
                    opacity: 0.7
                  }}>
                    Check In
                  </div>
                  <div style={{
                    fontSize: '16px',
                    color: '#6b5b4f',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    fontWeight: '400'
                  }}>
                    2:00 PM
                  </div>
                </div>
                
                <div style={{
                  padding: '20px 30px',
                  backgroundColor: 'rgba(107, 91, 79, 0.05)',
                  borderRadius: '2px',
                  border: '1px solid rgba(107, 91, 79, 0.1)'
                }}>
                  <div style={{
                    fontSize: '10px',
                    color: '#6b5b4f',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    marginBottom: '5px',
                    opacity: 0.7
                  }}>
                    Check Out
                  </div>
                  <div style={{
                    fontSize: '16px',
                    color: '#6b5b4f',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    fontWeight: '400'
                  }}>
                    12:00 PM
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Amenities */}
            <div style={{
              flex: 1,
              maxWidth: '500px'
            }}>
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.4)',
                backdropFilter: 'blur(20px)',
                borderRadius: '8px',
                padding: '50px 40px',
                border: '1px solid rgba(107, 91, 79, 0.1)',
                boxShadow: '0 20px 40px rgba(107, 91, 79, 0.1)'
              }}>
                <h3 style={{
                  fontSize: '18px',
                  color: '#6b5b4f',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  marginBottom: '30px',
                  fontWeight: '400',
                  textAlign: 'center'
                }}>
                  Amenities
                </h3>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  gap: '15px'
                }}>
                  {[
                    'Free Internet Access',
                    'Free Parking',
                    'Laundry Service',
                    'Room Service',
                    'Restaurant on Site'
                  ].map((amenity, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      fontSize: '12px',
                      color: '#6b5b4f',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      padding: '10px 0',
                      borderBottom: index < 4 ? '1px solid rgba(107, 91, 79, 0.1)' : 'none'
                    }}>
                      <div style={{
                        width: '6px',
                        height: '6px',
                        backgroundColor: '#8b7355',
                        borderRadius: '50%',
                        marginRight: '15px'
                      }}></div>
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '11px',
          color: '#6b5b4f',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          opacity: 0.6,
          zIndex: 2
        }}>
          Scroll to explore rooms
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1px',
          height: '30px',
          backgroundColor: '#6b5b4f',
          opacity: 0.3,
          zIndex: 2
        }}>
          <div style={{
            width: '1px',
            height: '10px',
            backgroundColor: '#6b5b4f',
            animation: 'scroll-indicator 2s ease-in-out infinite'
          }}></div>
        </div>

        <style>
          {`
            @keyframes scroll-indicator {
              0%, 100% { transform: translateY(0); opacity: 0; }
              50% { transform: translateY(20px); opacity: 1; }
            }
          `}
        </style>
      </div>
      {/* AUTH MODAL */}
      {showAuthModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: 'rgba(0,0,0,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <div style={{
            background: '#fff',
            width: '90%',
            maxWidth: '400px',
            padding: '30px',
            borderRadius: '8px',
            boxShadow: '0px 10px 30px rgba(0,0,0,0.2)',
            position: 'relative'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setShowAuthModal(false)}
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'transparent',
                border: 'none',
                fontSize: '18px',
                cursor: 'pointer'
              }}
            >
              ✕
            </button>

            <h3 style={{
              fontSize: '18px',
              textAlign: 'center',
              marginBottom: '20px',
              color: '#6b5b4f',
              textTransform: 'uppercase',
              letterSpacing: '2px'
            }}>
              {authMode === 'login' ? 'Login' : 'Register'}
            </h3>

            {authError && (
              <p style={{ color: 'red', fontSize: '12px', marginBottom: '10px', textAlign: 'center' }}>
                {authError}
              </p>
            )}

            <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              {authMode === 'register' && (
                <>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                    required
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    placeholder="Phone Number"
                    value={authForm.phone}
                    onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                    required
                    style={inputStyle}
                  />
                </>
              )}

              <input
                type="email"
                placeholder="Email"
                value={authForm.email}
                onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                required
                style={inputStyle}
              />

              <input
                type="password"
                placeholder="Password"
                value={authForm.password}
                onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                required
                style={inputStyle}
              />

              <button
                type="submit"
                disabled={loading}
                style={{
                  backgroundColor: '#8b7355',
                  color: '#fff',
                  border: 'none',
                  padding: '10px 0',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
              >
                {loading ? 'Please wait…' : authMode === 'login' ? 'Login' : 'Register'}
              </button>
            </form>

            <p style={{ marginTop: '12px', fontSize: '12px', textAlign: 'center' }}>
              {authMode === 'login' ? (
                <>
                  Don’t have an account?{' '}
                  <span
                    onClick={() => setAuthMode('register')}
                    style={{ color: '#6b5b4f', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Register
                  </span>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <span
                    onClick={() => setAuthMode('login')}
                    style={{ color: '#6b5b4f', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Login
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
      )}


      {/* Room Sections */}
      <div>
        <RoomSection roomKey="bunker" data={roomsData.bunker} imageLeft={true} />
        <RoomSection roomKey="room1" data={roomsData.room1} imageLeft={false} />
        <RoomSection roomKey="room2" data={roomsData.room2} imageLeft={true} />
      </div>

      {/* Reservation Form */}
      <div
        ref={formRef}
        style={{
          padding: '60px 40px',
          backgroundColor: '#f5f5f0',
          borderTop: '1px solid rgba(107, 91, 79, 0.1)'
        }}
      >
        <div
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            backgroundColor: 'rgba(255, 255, 255, 0.8)',
            borderRadius: '8px',
            padding: '40px',
            border: '1px solid rgba(107, 91, 79, 0.15)',
            boxShadow: '0 10px 30px rgba(107, 91, 79, 0.1)'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
            <h3
              style={{
                fontSize: '20px',
                color: '#6b5b4f',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                margin: 0,
                fontWeight: '400'
              }}
            >
              Make a Reservation
            </h3>
            {!user && (
              <div style={{
                padding: '10px 20px',
                backgroundColor: '#fff3cd',
                border: '1px solid #ffc107',
                borderRadius: '4px',
                fontSize: '11px',
                color: '#856404',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                ⚠️ Login Required
              </div>
            )}
            {user && (
              <div style={{
                padding: '10px 20px',
                backgroundColor: '#d4edda',
                border: '1px solid #28a745',
                borderRadius: '4px',
                fontSize: '11px',
                color: '#155724',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                ✓ Logged in as {user.name}
              </div>
            )}
          </div>

          {!user && (
            <div style={{
              padding: '20px',
              backgroundColor: '#f8f9fa',
              border: '1px solid rgba(107, 91, 79, 0.2)',
              borderRadius: '6px',
              marginBottom: '25px',
              textAlign: 'center'
            }}>
              <p style={{
                fontSize: '13px',
                color: '#6b5b4f',
                margin: '0 0 15px 0',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                Please login or register to make a reservation
              </p>
              <button
                onClick={() => {
                  setAuthMode('login');
                  setShowAuthModal(true);
                }}
                style={{
                  backgroundColor: '#8b7355',
                  color: '#f5f5f0',
                  border: 'none',
                  borderRadius: '25px',
                  padding: '10px 25px',
                  fontSize: '11px',
                  fontWeight: '400',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  marginRight: '10px'
                }}
              >
                Login
              </button>
              <button
                onClick={() => {
                  setAuthMode('register');
                  setShowAuthModal(true);
                }}
                style={{
                  backgroundColor: 'transparent',
                  color: '#8b7355',
                  border: '1px solid #8b7355',
                  borderRadius: '25px',
                  padding: '10px 25px',
                  fontSize: '11px',
                  fontWeight: '400',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer'
                }}
              >
                Register
              </button>
            </div>
          )}
      
          <form
            onSubmit={handleSubmitReservation}
            style={{
              display: 'grid',
              gridTemplateColumns: window.innerWidth <= 768 ? '1fr' : 'repeat(2, 1fr)',
              gap: '20px'
            }}
          >

            {/* Room selection */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: '#6b5b4f'
                }}
              >
                Room
              </label>
              <select
                name="room"
                value={selectedRoomKey}
                onChange={(e) => setSelectedRoomKey(e.target.value)}
                disabled={!user}
                style={{
                  padding: '10px 12px',
                  borderRadius: '4px',
                  border: '1px solid rgba(107, 91, 79, 0.3)',
                  fontSize: '13px',
                  backgroundColor: !user ? '#f5f5f5' : '#fdfdfb',
                  color: '#6b5b4f',
                  cursor: !user ? 'not-allowed' : 'pointer',
                  opacity: !user ? 0.6 : 1
                }}
              >
                <option value="bunker">Bunker Room</option>
                <option value="room1">Room 1</option>
                <option value="room2">Room 2</option>
              </select>
            </div>

            {/* Check-in date */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: '#6b5b4f'
                }}
              >
                Check-in Date
              </label>
              <input
                type="date"
                name="checkIn"
                value={form.checkIn}
                onChange={handleFormChange}
                disabled={!user}
                style={{
                  padding: '10px 12px',
                  borderRadius: '4px',
                  border: '1px solid rgba(107, 91, 79, 0.3)',
                  fontSize: '13px',
                  backgroundColor: !user ? '#f5f5f5' : '#fdfdfb',
                  color: '#6b5b4f',
                  cursor: !user ? 'not-allowed' : 'pointer',
                  opacity: !user ? 0.6 : 1
                }}
              />
            </div>

            {/* Nights */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: '#6b5b4f'
                }}
              >
                Nights
              </label>
              <input
                type="number"
                name="nights"
                min="1"
                value={form.nights}
                onChange={handleFormChange}
                disabled={!user}
                style={{
                  padding: '10px 12px',
                  borderRadius: '4px',
                  border: '1px solid rgba(107, 91, 79, 0.3)',
                  fontSize: '13px',
                  backgroundColor: !user ? '#f5f5f5' : '#fdfdfb',
                  color: '#6b5b4f',
                  cursor: !user ? 'not-allowed' : 'pointer',
                  opacity: !user ? 0.6 : 1
                }}
              />
            </div>

            {/* Guests */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: '#6b5b4f'
                }}
              >
                Guests
              </label>
              <input
                type="number"
                name="guests"
                min="1"
                value={form.guests}
                onChange={handleFormChange}
                disabled={!user}
                style={{
                  padding: '10px 12px',
                  borderRadius: '4px',
                  border: '1px solid rgba(107, 91, 79, 0.3)',
                  fontSize: '13px',
                  backgroundColor: !user ? '#f5f5f5' : '#fdfdfb',
                  color: '#6b5b4f',
                  cursor: !user ? 'not-allowed' : 'pointer',
                  opacity: !user ? 0.6 : 1
                }}
              />
            </div>

            {/* Notes */}
            <div
              style={{
                gridColumn: window.innerWidth <= 768 ? 'auto' : '1 / -1',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
            >
              <label
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  color: '#6b5b4f'
                }}
              >
                Special requests (optional)
              </label>
              <textarea
                name="notes"
                rows="3"
                value={form.notes}
                onChange={handleFormChange}
                disabled={!user}
                style={{
                  padding: '10px 12px',
                  borderRadius: '4px',
                  border: '1px solid rgba(107, 91, 79, 0.3)',
                  fontSize: '13px',
                  backgroundColor: !user ? '#f5f5f5' : '#fdfdfb',
                  color: '#6b5b4f',
                  resize: 'vertical',
                  cursor: !user ? 'not-allowed' : 'pointer',
                  opacity: !user ? 0.6 : 1
                }}
              />
            </div>

            {/* Submit button */}
            <div
              style={{
                gridColumn: window.innerWidth <= 768 ? 'auto' : '1 / -1',
                display: 'flex',
                justifyContent: 'flex-start',
                marginTop: '10px'
              }}
            >
              <button
                type="submit"
                disabled={!user || loading}
                style={{
                  backgroundColor: !user ? '#ccc' : '#8b7355',
                  color: '#f5f5f0',
                  border: 'none',
                  borderRadius: '25px',
                  padding: '12px 30px',
                  fontSize: '11px',
                  fontWeight: '400',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: !user ? 'not-allowed' : 'pointer',
                  fontFamily: 'GT America Mono Regular',
                  transition: 'all 0.3s ease',
                  opacity: !user ? 0.6 : 1
                }}
                onMouseOver={(e) => {
                  if (user) {
                    e.target.style.backgroundColor = '#6b5b4f';
                    e.target.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseOut={(e) => {
                  if (user) {
                    e.target.style.backgroundColor = '#8b7355';
                    e.target.style.transform = 'translateY(0)';
                  }
                }}
              >
                {loading ? 'Processing...' : (!user ? 'Login Required' : 'Confirm Reservation')}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Your Reservations */}
      {reservations.length > 0 && (
        <div
          style={{
            padding: '40px',
            backgroundColor: '#f5f5f0'
          }}
        >
          <div
            style={{
              maxWidth: '800px',
              margin: '0 auto',
              borderTop: '1px solid rgba(107, 91, 79, 0.15)',
              paddingTop: '30px'
            }}
          >
            <h3
              style={{
                fontSize: '16px',
                color: '#6b5b4f',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '20px',
                fontWeight: '400'
              }}
            >
              Your Reservations
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {reservations.map((res) => (
                <div
                  key={res.id}
                  style={{
                    padding: '15px 18px',
                    borderRadius: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: '1px solid rgba(107, 91, 79, 0.2)',
                    display: 'flex',
                    flexDirection: window.innerWidth <= 768 ? 'column' : 'row',
                    justifyContent: 'space-between',
                    gap: '10px',
                    alignItems: window.innerWidth <= 768 ? 'flex-start' : 'center'
                  }}
                >
                  <div style={{ fontSize: '12px', color: '#6b5b4f' }}>
                    <div style={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {res.roomTitle}
                    </div>
                    <div>
                      {res.checkIn} &middot; {res.nights} night(s) &middot; {res.guests}{' '}
                      guest(s)
                    </div>
                    {res.notes && (
                      <div style={{ marginTop: '4px', opacity: 0.8 }}>
                        Notes: {res.notes}
                      </div>
                    )}
                    <div style={{ marginTop: '4px', fontSize: '10px', opacity: 0.6 }}>
                      Status: {res.status || 'confirmed'}
                    </div>
                  </div>

                  <button
                    onClick={() => handleCancelReservation(res.id)}
                    style={{
                      backgroundColor: 'transparent',
                      color: '#b25b5b',
                      border: '1px solid rgba(178, 91, 91, 0.6)',
                      borderRadius: '20px',
                      padding: '6px 16px',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      cursor: 'pointer',
                      alignSelf: window.innerWidth <= 768 ? 'flex-start' : 'center'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer Section */}
      <div style={{
        padding: '60px 40px',
        textAlign: 'center',
        backgroundColor: '#f5f5f0'
      }}>
        <div style={{
          fontSize: '11px',
          color: '#6b5b4f',
          letterSpacing: '0.5px',
          textTransform: 'uppercase'
        }}>
          For inquiries and special requests<br/>
          <span style={{
            textDecoration: 'underline',
            cursor: 'pointer'
          }}>
            maybemars@gmail.com
          </span>
        </div>
      </div>
    </div>
  );
};

export default MaybeMarsReservation;