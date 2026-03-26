import React, { useRef, useState, useEffect } from 'react';

const EventsPage = () => {
  const sunflowerRef = useRef(null);
  const bimbaakasRef = useRef(null);
  const poetryRef = useRef(null);
  const jazzRef = useRef(null);
  
  const [visibleNavLinks, setVisibleNavLinks] = useState([]);

  useEffect(() => {
    const navLinks = ['sunflower', 'bimbaakas', 'poetry', 'jazz'];
    
    // Animate navigation links only
    navLinks.forEach((link, index) => {
      setTimeout(() => {
        setVisibleNavLinks(prev => [...prev, link]);
      }, index * 200); // 200ms delay between each nav link
    });
  }, []);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const eventsData = {
    sunflower: {
      title: '🌻 SUNFLOWER SESSIONS',
      video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      poster: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
      description: "An intimate acoustic series featuring local and international artists performing in our cozy corner space. These sessions celebrate the raw beauty of unplugged music, creating authentic connections between artists and audience in a warm, sunlit atmosphere that captures the essence of creative collaboration.",
      link: " Go to Session archives"
    },
    bimbaakas: {
      title: '📽️ BIM BAAKAS',
      video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      poster: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop",
      description: "A curated film screening series showcasing independent cinema, documentaries, and experimental works from emerging filmmakers. Each screening is followed by intimate discussions with creators, fostering a deeper appreciation for visual storytelling and cinematic arts within our creative community.",
      link: "Photo archive access"
    },
    poetry: {
      title: '✍️ POETRY NIGHTS',
      video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      poster: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
      description: "Monthly spoken word evenings where poets, writers, and storytellers share their work in an intimate candlelit setting. These gatherings celebrate the power of language and create a space for both established and emerging voices to connect with our community through the art of storytelling.",
      link: "Browse poetry archives"
    },
    jazz: {
      title: '🎷 LATE NIGHT JAZZ',
      video: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      poster: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop",
      description: "Sophisticated evening performances featuring local jazz musicians and occasional touring artists. These sessions transform our space into an intimate jazz club, complete with dimmed lighting and carefully curated cocktails, creating the perfect atmosphere for musical exploration and late-night conversations.",
      link: "View performance schedule"
    }
  };

  const EventSection = ({ sectionKey, data, ref, isEven }) => (
    <div ref={ref} style={{
      display: 'flex',
      minHeight: '100vh',
      position: 'relative',
      backgroundColor: '#f5f5f0',
      fontFamily: 'GT America Mono Regular',
      gap: '20px',
      padding: '0 40px'
    }}>
      {/* Left Column */}
      <div style={{
        width: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isEven ? 'center' : 'flex-end',
        position: 'relative',
        padding: '0 40px'
      }}>
        {isEven ? (
          // Video on left for even sections
          <div style={{
            width: '80%',
            height: '70%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <div style={{
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              backgroundColor: '#2a2a2a',
              position: 'relative'
            }}>
              <video 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                autoPlay
                loop
                muted
                playsInline
                poster={data.poster}
              >
                <source src={data.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        ) : (
          // Text on left for odd sections
          <div style={{
            width: '70%',
            maxHeight: '70%',
            overflowY: 'auto',
            padding: '20px 0px 20px 20px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}>
            <style>
              {`
                .event-text-scroll::-webkit-scrollbar {
                  display: none;
                }
              `}
            </style>
            <div className="event-text-scroll">
              <div style={{
                marginBottom: '40px'
              }}>
                <h2 style={{
                  fontSize: '36px',
                  fontWeight: '300',
                  color: '#6b5b4f',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  marginBottom: '30px',
                  lineHeight: '1.2'
                }}>
                  {data.title}
                </h2>
                <p style={{
                  fontSize: '13px',
                  color: '#6b5b4f',
                  lineHeight: '1.6',
                  marginBottom: '40px',
                  fontWeight: '400',
                  letterSpacing: '0.2px',
                   textAlign: 'justify',
                  textTransform: 'uppercase'
                }}>
                  {data.description}
                </p>
                <div style={{
                  fontSize: '11px',
                  color: '#6b5b4f',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase'
                }}>
                  <span style={{
                    textDecoration: 'underline',
                    cursor: 'pointer'
                  }}>
                    {data.link}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Column */}
      <div style={{
        width: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isEven ? 'flex-start' : 'center',
        position: 'relative',
        padding: '0 40px'
      }}>
        {isEven ? (
          // Text on right for even sections
          <div style={{
            width: '70%',
            maxHeight: '70%',
            overflowY: 'auto',
            padding: '20px 20px 20px 0px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}>
            <div className="event-text-scroll">
              <div style={{
                marginBottom: '40px'
              }}>
                <h2 style={{
                  fontSize: '36px',
                  fontWeight: '300',
                  color: '#6b5b4f',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  marginBottom: '30px',
                  lineHeight: '1.2'
                }}>
                  {data.title}
                </h2>
                <p style={{
                  fontSize: '13px',
                  color: '#6b5b4f',
                  lineHeight: '1.6',
                  marginBottom: '40px',
                  fontWeight: '400',
                  letterSpacing: '0.2px',
                   textAlign: 'justify',
                  textTransform: 'uppercase'
                }}>
                  {data.description}
                </p>
                <div style={{
                  fontSize: '11px',
                  color: '#6b5b4f',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase'
                }}>
                  <span style={{
                    textDecoration: 'underline',
                    cursor: 'pointer'
                  }}>
                    {data.link}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Video on right for odd sections
          <div style={{
            width: '80%',
            height: '70%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            <div style={{
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              backgroundColor: '#2a2a2a',
              position: 'relative'
            }}>
              <video 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
                autoPlay
                loop
                muted
                playsInline
                poster={data.poster}
              >
                <source src={data.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div style={{
      fontFamily: 'GT America Mono Regular, monospace',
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
        zIndex: 1000,
        fontFamily: 'GT America Mono Regular',
      }}>
        <a href="/" style={{ marginRight: '30px', cursor: 'pointer', textDecoration: 'none', color: 'black' }}>MAYBE MARS</a>
        <a href="/menu" style={{ marginRight: '30px', cursor: 'pointer', textDecoration: 'none', color: 'black' }}>MENU</a>
        <span style={{ marginRight: '30px', cursor: 'pointer' }}>RESERVATION</span>
        <span style={{ marginRight: '30px', cursor: 'pointer', textDecoration: 'underline' }}>LIVE EVENTS</span>
        <span style={{ marginRight: '30px', cursor: 'pointer' }}>CONTACT</span>
      </div>

      {/* Event Section Navigation */}
      <div style={{
        position: 'absolute',
        top: '50px',
        left: '120px',
        fontSize: '11px',
        color: '#6b5b4f',
        letterSpacing: '0.5px',
        textTransform: 'uppercase',
        zIndex: 1000,
        display: 'flex',
        fontFamily: 'GT America Mono Regular',
        gap: '30px'
      }}>
        <span
          onClick={() => scrollToSection(sunflowerRef)}
          style={{ 
            cursor: 'pointer', 
            color: '#6b5b4f',
            opacity: visibleNavLinks.includes('sunflower') ? 1 : 0,
            transform: visibleNavLinks.includes('sunflower') ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
          }}
        >
          SUNFLOWER
        </span>
        <span
          onClick={() => scrollToSection(bimbaakasRef)}
          style={{ 
            cursor: 'pointer', 
            color: '#6b5b4f',
            opacity: visibleNavLinks.includes('bimbaakas') ? 1 : 0,
            transform: visibleNavLinks.includes('bimbaakas') ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
          }}
        >
          BIM BAAKAS
        </span>
        <span
          onClick={() => scrollToSection(poetryRef)}
          style={{ 
            cursor: 'pointer', 
            color: '#6b5b4f',
            opacity: visibleNavLinks.includes('poetry') ? 1 : 0,
            transform: visibleNavLinks.includes('poetry') ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
          }}
        >
          POETRY
        </span>
        <span
          onClick={() => scrollToSection(jazzRef)}
          style={{ 
            cursor: 'pointer', 
            color: '#6b5b4f',
            opacity: visibleNavLinks.includes('jazz') ? 1 : 0,
            transform: visibleNavLinks.includes('jazz') ? 'translateY(0)' : 'translateY(10px)',
            transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
          }}
        >
          JAZZ
        </span>
      </div>

      {/* Event Sections */}
      <div style={{ paddingTop: '40px' }}>
        <EventSection 
          sectionKey="sunflower" 
          data={eventsData.sunflower} 
          ref={sunflowerRef} 
          isEven={true} 
        />
        <EventSection 
          sectionKey="bimbaakas" 
          data={eventsData.bimbaakas} 
          ref={bimbaakasRef} 
          isEven={false} 
        />
        <EventSection 
          sectionKey="poetry" 
          data={eventsData.poetry} 
          ref={poetryRef} 
          isEven={true} 
        />
        <EventSection 
          sectionKey="jazz" 
          data={eventsData.jazz} 
          ref={jazzRef} 
          isEven={false} 
        />
      </div>
    </div>
  );
};

export default EventsPage;