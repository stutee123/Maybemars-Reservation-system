import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StaffDashboard = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [reservations, setReservations] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('staffToken');
    if (token) {
      verifyToken(token);
    }
  }, []);

  const verifyToken = async (token) => {
    try {
      const response = await fetch('http://localhost:5001/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const user = await response.json();
        if (user.role === 'staff') {
          setIsLoggedIn(true);
          fetchReservations(token);
          fetchStats(token);
        } else {
          localStorage.removeItem('staffToken');
        }
      } else {
        localStorage.removeItem('staffToken');
      }
    } catch (err) {
      console.error('Token verification failed:', err);
      localStorage.removeItem('staffToken');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5001/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        if (data.user.role === 'staff') {
          localStorage.setItem('staffToken', data.token);
          setIsLoggedIn(true);
          fetchReservations(data.token);
          fetchStats(data.token);
        } else {
          setError('Staff access required');
        }
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection error. Make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('staffToken');
    setIsLoggedIn(false);
    setReservations([]);
    setStats(null);
  };

  const fetchReservations = async (token) => {
    try {
      const response = await fetch('http://localhost:5001/api/reservations/all', {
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

  const fetchStats = async (token) => {
    try {
      const response = await fetch('http://localhost:5001/api/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const handleCancelReservation = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) {
      return;
    }

    const token = localStorage.getItem('staffToken');
    try {
      const response = await fetch(`http://localhost:5001/api/reservations/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        fetchReservations(token);
        fetchStats(token);
      } else {
        alert('Failed to cancel reservation');
      }
    } catch (err) {
      alert('Error canceling reservation');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (!isLoggedIn) {
    return (
      <div style={{
        fontFamily: 'GT America Mono Regular',
        backgroundColor: '#f5f5f0',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '8px',
          padding: '40px',
          maxWidth: '400px',
          width: '100%',
          border: '1px solid rgba(107, 91, 79, 0.15)',
          boxShadow: '0 10px 30px rgba(107, 91, 79, 0.1)'
        }}>
          <h2 style={{
            fontSize: '24px',
            color: '#6b5b4f',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: '30px',
            textAlign: 'center'
          }}>
            Staff Login
          </h2>

          {error && (
            <div style={{
              padding: '12px',
              backgroundColor: '#ffe0e0',
              color: '#b25b5b',
              borderRadius: '4px',
              marginBottom: '20px',
              fontSize: '12px'
            }}>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#6b5b4f',
                marginBottom: '8px'
              }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '4px',
                  border: '1px solid rgba(107, 91, 79, 0.3)',
                  fontSize: '13px',
                  backgroundColor: '#fdfdfb',
                  color: '#6b5b4f',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                fontSize: '11px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: '#6b5b4f',
                marginBottom: '8px'
              }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  borderRadius: '4px',
                  border: '1px solid rgba(107, 91, 79, 0.3)',
                  fontSize: '13px',
                  backgroundColor: '#fdfdfb',
                  color: '#6b5b4f',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                backgroundColor: '#8b7355',
                color: '#f5f5f0',
                border: 'none',
                borderRadius: '25px',
                padding: '12px 30px',
                fontSize: '11px',
                fontWeight: '400',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.6 : 1
              }}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div style={{
            marginTop: '20px',
            textAlign: 'center',
            fontSize: '10px',
            color: '#6b5b4f',
            opacity: 0.7
          }}>
            Default: staff@maybemars.com / staff123
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      fontFamily: 'GT America Mono Regular',
      backgroundColor: '#f5f5f0',
      minHeight: '100vh',
      padding: '40px'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '40px',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h1 style={{
            fontSize: '32px',
            color: '#6b5b4f',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            margin: 0
          }}>
            Staff Dashboard
          </h1>
          <p style={{
            fontSize: '11px',
            color: '#6b5b4f',
            opacity: 0.7,
            marginTop: '5px'
          }}>
            Reservation Management System
          </p>
        </div>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <a
            href="/"
            style={{
              fontSize: '11px',
              color: '#6b5b4f',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
          >
            Back to Site
          </a>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: 'transparent',
              color: '#6b5b4f',
              border: '1px solid rgba(107, 91, 79, 0.3)',
              borderRadius: '20px',
              padding: '8px 20px',
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Statistics */}
      {stats && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid rgba(107, 91, 79, 0.15)'
          }}>
            <div style={{
              fontSize: '10px',
              color: '#6b5b4f',
              opacity: 0.7,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '8px'
            }}>
              Total Reservations
            </div>
            <div style={{
              fontSize: '32px',
              color: '#6b5b4f',
              fontWeight: '300'
            }}>
              {stats.total}
            </div>
          </div>

          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            padding: '20px',
            borderRadius: '8px',
            border: '1px solid rgba(107, 91, 79, 0.15)'
          }}>
            <div style={{
              fontSize: '10px',
              color: '#6b5b4f',
              opacity: 0.7,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '8px'
            }}>
              Confirmed
            </div>
            <div style={{
              fontSize: '32px',
              color: '#6b5b4f',
              fontWeight: '300'
            }}>
              {stats.confirmed}
            </div>
          </div>
        </div>
      )}

      {/* Reservations List */}
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: '8px',
        padding: '30px',
        border: '1px solid rgba(107, 91, 79, 0.15)'
      }}>
        <h2 style={{
          fontSize: '18px',
          color: '#6b5b4f',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginBottom: '25px'
        }}>
          All Reservations ({reservations.length})
        </h2>

        {reservations.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#6b5b4f',
            opacity: 0.6
          }}>
            No reservations found
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: '15px'
          }}>
            {reservations.map((res) => (
              <div
                key={res.id}
                style={{
                  padding: '20px',
                  borderRadius: '6px',
                  border: '1px solid rgba(107, 91, 79, 0.2)',
                  backgroundColor: '#fdfdfb'
                }}
              >
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: window.innerWidth <= 768 ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '15px',
                  marginBottom: '15px'
                }}>
                  <div>
                    <div style={{
                      fontSize: '10px',
                      color: '#6b5b4f',
                      opacity: 0.7,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '5px'
                    }}>
                      Room
                    </div>
                    <div style={{
                      fontSize: '14px',
                      color: '#6b5b4f',
                      fontWeight: '500'
                    }}>
                      {res.room_title}
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontSize: '10px',
                      color: '#6b5b4f',
                      opacity: 0.7,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '5px'
                    }}>
                      Check-in
                    </div>
                    <div style={{
                      fontSize: '13px',
                      color: '#6b5b4f'
                    }}>
                      {formatDate(res.check_in)}
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontSize: '10px',
                      color: '#6b5b4f',
                      opacity: 0.7,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '5px'
                    }}>
                      Duration
                    </div>
                    <div style={{
                      fontSize: '13px',
                      color: '#6b5b4f'
                    }}>
                      {res.nights} night(s) · {res.guests} guest(s)
                    </div>
                  </div>

                  <div>
                    <div style={{
                      fontSize: '10px',
                      color: '#6b5b4f',
                      opacity: 0.7,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '5px'
                    }}>
                      Status
                    </div>
                    <div style={{
                      fontSize: '13px',
                      color: '#6b5b4f',
                      textTransform: 'uppercase'
                    }}>
                      {res.status}
                    </div>
                  </div>
                </div>

                <div style={{
                  paddingTop: '15px',
                  borderTop: '1px solid rgba(107, 91, 79, 0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '15px'
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '10px',
                      color: '#6b5b4f',
                      opacity: 0.7,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      marginBottom: '5px'
                    }}>
                      Customer
                    </div>
                    <div style={{
                      fontSize: '12px',
                      color: '#6b5b4f'
                    }}>
                      {res.user_name} ({res.user_email})
                      {res.user_phone && ` · ${res.user_phone}`}
                    </div>
                    {res.notes && (
                      <div style={{
                        fontSize: '11px',
                        color: '#6b5b4f',
                        opacity: 0.8,
                        marginTop: '8px',
                        fontStyle: 'italic'
                      }}>
                        Notes: {res.notes}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleCancelReservation(res.id)}
                    style={{
                      backgroundColor: 'transparent',
                      color: '#b25b5b',
                      border: '1px solid rgba(178, 91, 91, 0.6)',
                      borderRadius: '20px',
                      padding: '8px 20px',
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffDashboard;

