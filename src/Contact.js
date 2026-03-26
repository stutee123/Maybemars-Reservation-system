import React, { useState, useEffect, useRef } from 'react';

const MaybeMarsContact = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const testimonials = [
    {
      quote: "A transcendent experience. The coffee rivals the best in the world, and the creative energy is palpable. This isn't just a cafe—it's a cultural sanctuary.",
      author: "— ELENA RODRIGUEZ",
      title: "ARCHITECTURAL PHOTOGRAPHER",
      rating: "⭐⭐⭐⭐⭐",
      location: "BARCELONA"
    },
    {
      quote: "The poetry nights transformed my understanding of spoken word. Raw, authentic, deeply moving. Maybe Mars creates space for voices that need to be heard.",
      author: "— DAVID CHEN",
      title: "WRITER & POET",
      rating: "⭐⭐⭐⭐⭐",
      location: "SINGAPORE"
    },
    {
      quote: "Found my creative home here. The sunflower sessions introduced me to musicians I never would have discovered. Pure artistic serendipity.",
      author: "— PRIYA SHARMA",
      title: "DOCUMENTARY FILMMAKER",
      rating: "⭐⭐⭐⭐⭐",
      location: "MUMBAI"
    },
    {
      quote: "Minimalist perfection. Every detail curated with intention. The brunch menu is a meditation on flavor, presentation, and seasonal ingredients.",
      author: "— JAMES MORRISON",
      title: "CULINARY CRITIC",
      rating: "⭐⭐⭐⭐⭐",
      location: "LONDON"
    },
    {
      quote: "The jazz nights here rival any venue I've experienced globally. Intimate, sophisticated, transformative. A true hidden gem in Kathmandu.",
      author: "— RITA NAKAMURA",
      title: "MUSIC JOURNALIST",
      rating: "⭐⭐⭐⭐⭐",
      location: "TOKYO"
    },
    {
      quote: "A masterclass in spatial design and community building. Maybe Mars doesn't just serve coffee—it cultivates connections and inspires creativity.",
      author: "— ALEX THOMPSON",
      title: "CREATIVE DIRECTOR",
      rating: "⭐⭐⭐⭐⭐",
      location: "NEW YORK"
    }
  ];

  // Auto-scroll testimonials
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length, isHovered]);

  const scrollToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(prev => prev === 0 ? testimonials.length - 1 : prev - 1);
  };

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
            <div style={{ display: 'flex', gap: '30px' }}>
              <span style={{ cursor: 'pointer' }}>MAYBE MARS</span>
              <a href="/menu" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>MENU</a>
              <a href="/reservation" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>RESERVATION</a>
              <a href="/events" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>LIVE EVENTS</a>
              <a href="/contact" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>CONTACT</a>
            </div>
           
          </div>

      {/* Contact / Location Section */}
      <div style={{
        display: 'flex',
        minHeight: '70vh',
        alignItems: 'center',
        gap: '40px',
        padding: '80px 40px 60px 40px',
        flexDirection: window.innerWidth <= 768 ? 'column' : 'row'
      }}>
        {/* Left Column - Contact Details */}
        <div style={{
          flex: 1,
          maxWidth: window.innerWidth <= 768 ? '100%' : '50%'
        }}>
          {/* Main Title */}
          <div style={{
            marginBottom: '50px'
          }}>
            <h1 style={{
              fontSize: window.innerWidth <= 768 ? '32px' : '48px',
              fontWeight: '300',
              color: '#6b5b4f',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '20px',
              lineHeight: '1.2'
            }}>
              CONTACT / LOCATION
            </h1>
          </div>

          {/* Contact Grid */}
          <div style={{
            display: 'grid',
            gap: '25px',
            marginBottom: '40px'
          }}>
            {[
              { label: 'Address', value: 'Swoyambhu, Kathmandu\nNepal' },
              { label: 'Phone', value: '+977 9812345678' },
              { label: 'Email', value: 'maybemars@gmail.com', clickable: true },
              { label: 'Parking', value: 'Free' },
              { label: 'Hours', value: 'Mon - Sun: 8:00 AM - 11:00 PM' }
            ].map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '20px',
                padding: '15px 0',
                borderBottom: index < 4 ? '1px solid rgba(107, 91, 79, 0.1)' : 'none'
              }}>
                <div style={{
                  width: '6px',
                  height: '6px',
                  backgroundColor: '#8b7355',
                  borderRadius: '50%',
                  marginTop: '8px',
                  flexShrink: 0
                }}></div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: '12px',
                    color: '#6b5b4f',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                    marginBottom: '5px',
                    opacity: 0.7
                  }}>
                    {item.label}
                  </div>
                  <div style={{
                    fontSize: '15px',
                    color: '#6b5b4f',
                    letterSpacing: '0.5px',
                    lineHeight: '1.4',
                    textTransform: item.clickable ? 'none' : 'uppercase',
                    cursor: item.clickable ? 'pointer' : 'default',
                    textDecoration: item.clickable ? 'underline' : 'none',
                    whiteSpace: 'pre-line'
                  }}>
                    {item.value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div style={{
            padding: '30px 0',
            borderTop: '1px solid rgba(107, 91, 79, 0.1)',
            textAlign: 'left'
          }}>
            <div style={{
              fontSize: '11px',
              color: '#6b5b4f',
              letterSpacing: '0.5px',
              textTransform: 'uppercase'
            }}>
              For inquiries and reservations<br/>
              <span style={{
                textDecoration: 'underline',
                cursor: 'pointer'
              }}>
                maybemars@gmail.com
              </span>
            </div>
          </div>
        </div>

        {/* Right Column - Map */}
        <div style={{
          flex: 1,
          maxWidth: window.innerWidth <= 768 ? '100%' : '50%',
          height: '400px'
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(107, 91, 79, 0.1)',
            border: '1px solid rgba(107, 91, 79, 0.1)'
          }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.0367889945887!2d85.28880317517077!3d27.71930117619145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19ec82bde363%3A0xb48f160049977e80!2sMaybe%20Mars!5e0!3m2!1sen!2snp!4v1721381301343!5m2!1sen!2snp"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Maybe Mars Location"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div style={{
        padding: '80px 40px',
        backgroundColor: '#f5f5f0'
      }}>
        <h2 style={{
          fontSize: '32px',
          fontWeight: '300',
          color: '#6b5b4f',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          textAlign: 'center',
          marginBottom: '60px'
        }}>
          Reviews and Testimonials
        </h2>

        {/* Testimonial Carousel */}
        <div 
          style={{
            position: 'relative',
            maxWidth: '1200px',
            margin: '0 auto',
            overflow: 'hidden'
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div style={{
            display: 'flex',
            transform: `translateX(-${currentTestimonial * (window.innerWidth <= 768 ? 100 : 33.333)}%)`,
            transition: 'transform 0.6s ease-in-out',
            gap: '20px'
          }}>
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                style={{
                  minWidth: window.innerWidth <= 768 ? '100%' : 'calc(33.333% - 14px)',
                  backgroundColor: '#ffffff',
                  padding: '40px 30px',
                  borderRadius: '10px',
                  boxShadow: '0 8px 25px rgba(107, 91, 79, 0.1)',
                  border: '1px solid rgba(107, 91, 79, 0.05)',
                  textAlign: 'center',
                  position: 'relative'
                }}
              >
                <div style={{
                  fontSize: '24px',
                  marginBottom: '10px'
                }}>
                  {testimonial.rating}
                </div>
                
                <p style={{
                  fontSize: '13px',
                  color: '#6b5b4f',
                  lineHeight: '1.6',
                  marginBottom: '25px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.2px',
                  fontStyle: 'italic'
                }}>
                  "{testimonial.quote}"
                </p>
                
                <div style={{
                  fontSize: '11px',
                  color: '#8b7355',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  fontWeight: '600',
                  marginBottom: '5px'
                }}>
                  {testimonial.author}
                </div>
                
                <div style={{
                  fontSize: '10px',
                  color: '#8b7355',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  opacity: 0.7
                }}>
                  {testimonial.title} • {testimonial.location}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            style={{
              position: 'absolute',
              left: '-20px',
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(245, 245, 240, 0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              cursor: 'pointer',
              fontSize: '20px',
              color: '#6b5b4f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 4px 15px rgba(107, 91, 79, 0.2)',
              zIndex: 10
            }}
          >
            ‹
          </button>

          <button
            onClick={nextTestimonial}
            style={{
              position: 'absolute',
              right: '-20px',
              top: '50%',
              transform: 'translateY(-50%)',
              backgroundColor: 'rgba(245, 245, 240, 0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '50px',
              height: '50px',
              cursor: 'pointer',
              fontSize: '20px',
              color: '#6b5b4f',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 4px 15px rgba(107, 91, 79, 0.2)',
              zIndex: 10
            }}
          >
            ›
          </button>
        </div>

        {/* Dots Indicator */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          marginTop: '40px'
        }}>
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToTestimonial(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: index === currentTestimonial ? '#6b5b4f' : 'rgba(107, 91, 79, 0.3)',
                cursor: 'pointer',
                transition: 'background-color 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #dcdcdc',
        padding: '30px 40px',
        backgroundColor: '#f5f5f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: window.innerWidth <= 768 ? 'column' : 'row',
        gap: window.innerWidth <= 768 ? '20px' : '0'
      }}>
        {/* Left Side - Logo */}
        <div style={{
          fontSize: '13px',
          color: '#6b5b4f',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          fontWeight: '400'
        }}>
          maybe mars
        </div>

        {/* Right Side - Links */}
        <div style={{
          display: 'flex',
          gap: '25px',
          fontSize: '11px',
          color: '#6b5b4f',
          letterSpacing: '0.5px',
          textTransform: 'uppercase',
          flexWrap: 'wrap',
          justifyContent: window.innerWidth <= 768 ? 'center' : 'flex-end'
        }}>
          <a href="#" style={{ textDecoration: 'none', color: '#6b5b4f', cursor: 'pointer' }}>Instagram</a>
          <a href="#" style={{ textDecoration: 'none', color: '#6b5b4f', cursor: 'pointer' }}>Terms</a>
          <a href="#" style={{ textDecoration: 'none', color: '#6b5b4f', cursor: 'pointer' }}>Privacy</a>
          <a href="#" style={{ textDecoration: 'none', color: '#6b5b4f', cursor: 'pointer' }}>Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default MaybeMarsContact;