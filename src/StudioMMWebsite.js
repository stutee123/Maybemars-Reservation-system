import React from 'react';

const StudioMMWebsite = () => {
  const images = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
      alt: "Modern dining room with wooden elements"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop",
      alt: "Contemporary living space with fireplace"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      alt: "Floral arrangement display"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
      alt: "Sculptural elements and books"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop",
      alt: "Minimalist interior design"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
      alt: "Architectural space with natural light"
    }
  ];

  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .desktop-layout {
              display: none !important;
            }
            .mobile-layout {
              display: block !important;
            }
          }
          @media (min-width: 769px) {
            .desktop-layout {
              display: flex !important;
            }
            .mobile-layout {
              display: none !important;
            }
          }
          .mobile-nav-menu {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-top: 10px;
          }
          .mobile-nav-menu a {
            font-size: 10px;
            text-decoration: none;
            color: black;
            cursor: pointer;
          }
          .scrollable-content::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      {/* Desktop Layout */}
      <div className="desktop-layout" style={{
        fontFamily: 'Helvetica',
        backgroundColor: '#f5f5f0',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex'
      }}>
        {/* Left Column - Fixed with Image */}
        <div style={{
          width: '50%',
          height: '100vh',
          backgroundColor: '#f5f5f0',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          padding: '0'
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

          {/* Full Image */}
          <div style={{
            width: '100%',
            height: '80vh',
            position: 'relative',
            top: '60px',
            overflow: 'hidden'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
              alt="Studio showcase"
              style={{
                width: '60%',
                height: '80%',
                objectFit: 'cover',
                display: 'block'
              }}
            />
          </div>

          {/* Text Content Overlay */}
          <div style={{
            position: 'absolute',
            bottom: '0px',
            left: '20px',
            right: '20px',
            backgroundColor: 'rgba(245, 245, 240, 0.95)',
            padding: '16px 20px',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            gap: '40px'
          }}>
            <div style={{ flex: 1 }}>
              <p style={{
                fontSize: '13px',
                color: '#6b5b4f',
                lineHeight: '1.6',
                margin: '0',
                fontWeight: '400',
                letterSpacing: '0.2px',
                textAlign: 'justify',
                textTransform: 'uppercase'
              }}>
                MAYBE MARS IS THE EXPERIENTIAL CAFE AND
                CREATIVE STUDIO BASED IN SWOYAMBHU, KATHMANDU.
              </p>
            </div>

            <div style={{ flex: 1 }}>
              <p style={{
                fontSize: '11px',
                color: '#6b5b4f',
                lineHeight: '1.3',
                margin: '0',
                fontWeight: '400',
                letterSpacing: '0.2px',
                textAlign: 'justify',
                textTransform: 'uppercase'
              }}>
                The founders of Maybe Mars Café, a collective of designers,
                architects, and artists, envisioned a place that would be more 
                than just a coffee shop. They wanted it to be a creative hub where
                people could meet, collaborate, and draw inspiration.
                The idea was to create an environment that blends minimalism with a warm,
                inviting atmosphere—a place where both creative professionals 
                and casual visitors could come together.
              </p>
            </div>
          </div>
        </div>

        {/* Fixed STUDIO MM Text */}
        <div style={{
          position: 'absolute',
          top: '40px',
          left: '50%',
          zIndex: 10,
          pointerEvents: 'none',
          transform: 'translateX(-20%)'
        }}>
          <h1 style={{
            fontSize: '130px',
            fontWeight: '300',
            color: '#6b5b4f',
            margin: '0',
            letterSpacing: '4px',
            lineHeight: '0.85',
            whiteSpace: 'nowrap',
            transform: 'scaleY(1.2)',
            transformOrigin: 'center'
          }}>
            MAYBÉ MARS
          </h1>
        </div>

        {/* Right Column - Scrollable */}
        <div style={{
          width: '50%',
          height: '100vh',
          backgroundColor: '#f5f5f0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Inquiries Text */}
          <div style={{
            position: 'absolute',
            top: '200px',
            right: '40px',
            fontSize: '11px',
            color: '#6b5b4f',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            zIndex: 10,
            textAlign: 'right'
          }}>
            INQUIRIES<br/>
            <span style={{
              textDecoration: 'underline',
              cursor: 'pointer'
            }}>
              maybemarscoffee@gmail.com
            </span>
          </div>

          {/* Scrollable Images */}
          <div className="scrollable-content" style={{
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
            overflowX: 'hidden',
            padding: '250px 40px 40px 40px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}>
            <div style={{
              minHeight: 'calc(100vh + 600px)'
            }}>
              {images.map((image, index) => {
                const isSmall = index % 2 === 0;
                const imageWidth = isSmall ? '60%' : '75%';
                const imageHeight = isSmall ? '300px' : '700px';
                const alignment = isSmall ? 'center' : 'right';

                let marginLeft, marginRight;

                if (alignment === 'center') {
                  marginLeft = 'auto';
                  marginRight = 'auto';
                } else {
                  marginLeft = 'auto';
                  marginRight = '90px';
                }

                return (
                  <div key={image.id} style={{
                    width: imageWidth,
                    height: imageHeight,
                    marginBottom: '90px',
                    position: 'relative',
                    overflow: 'hidden',
                    marginLeft,
                    marginRight
                  }}>
                    <img 
                      src={image.src}
                      alt={image.alt}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block'
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="mobile-layout" style={{
        fontFamily: 'GT America Mono Regular',
        backgroundColor: '#f5f5f0',
        minHeight: '100vh',
        width: '100%',
        display: 'none'
      }}>
        {/* Mobile Navigation */}
        <div style={{
          padding: '20px',
          backgroundColor: '#f5f5f0',
          position: 'sticky',
          top: 0,
          zIndex: 100,
          borderBottom: '1px solid rgba(107, 91, 79, 0.1)'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '15px'
          }}>
            <img 
              src="logo.png" 
              alt="Maybe Mars Logo" 
              style={{
                height: '40px',
                width: 'auto'
              }}
            />
            <span style={{
              marginLeft: '15px',
              fontSize: '12px',
              color: 'black',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              fontWeight: '600'
            }}>
              MAYBE MARS
            </span>
          </div>
          <div className="mobile-nav-menu">
            <a href="/menu">MENU</a>
            <a href="/reservation">RESERVATION</a>
            <a href="/events">LIVE EVENTS</a>
            <a href="/contact">CONTACT</a>
          </div>
        </div>

        {/* Mobile Hero Title */}
        <div style={{
          padding: '40px 20px',
          textAlign: 'center',
          backgroundColor: '#f5f5f0'
        }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: '300',
            color: '#6b5b4f',
            margin: '0',
            letterSpacing: '2px',
            lineHeight: '0.9',
            transform: 'scaleY(1.2)',
            transformOrigin: 'center'
          }}>
            MAYBÉ MARS
          </h1>
        </div>

        {/* Mobile Main Image */}
        <div style={{
          padding: '0 20px',
          marginBottom: '30px'
        }}>
          <img 
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
            alt="Studio showcase"
            style={{
              width: '100%',
              height: '300px',
              objectFit: 'cover',
              display: 'block'
            }}
          />
        </div>

        {/* Mobile Description Text */}
        <div style={{
          padding: '0 20px',
          marginBottom: '40px'
        }}>
          <div style={{
            backgroundColor: 'rgba(245, 245, 240, 0.95)',
            padding: '20px',
            backdropFilter: 'blur(10px)',
            marginBottom: '20px'
          }}>
            <p style={{
              fontSize: '12px',
              color: '#6b5b4f',
              lineHeight: '1.6',
              margin: '0 0 15px 0',
              fontWeight: '400',
              letterSpacing: '0.2px',
              textAlign: 'justify',
              textTransform: 'uppercase'
            }}>
              MAYBE MARS IS THE EXPERIENTIAL CAFE AND
              CREATIVE STUDIO BASED IN SWOYAMBHU, KATHMANDU.
            </p>
            <p style={{
              fontSize: '10px',
              color: '#6b5b4f',
              lineHeight: '1.4',
              margin: '0',
              fontWeight: '400',
              letterSpacing: '0.2px',
              textAlign: 'justify',
              textTransform: 'uppercase'
            }}>
              The founders of Maybe Mars Café, a collective of designers,
              architects, and artists, envisioned a place that would be more 
              than just a coffee shop. They wanted it to be a creative hub where
              people could meet, collaborate, and draw inspiration.
              The idea was to create an environment that blends minimalism with a warm,
              inviting atmosphere—a place where both creative professionals 
              and casual visitors could come together.
            </p>
          </div>
        </div>

        {/* Mobile Contact */}
        <div style={{
          padding: '0 20px',
          marginBottom: '40px',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '11px',
            color: '#6b5b4f',
            letterSpacing: '0.5px',
            textTransform: 'uppercase'
          }}>
            INQUIRIES<br/>
            <span style={{
              textDecoration: 'underline',
              cursor: 'pointer'
            }}>
              maybemars@gmail.com
            </span>
          </div>
        </div>

        {/* Mobile Gallery */}
        <div style={{
          padding: '0 20px 40px 20px'
        }}>
          {images.map((image, index) => (
            <div key={image.id} style={{
              width: '100%',
              height: '250px',
              marginBottom: '30px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <img 
                src={image.src}
                alt={image.alt}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default StudioMMWebsite;