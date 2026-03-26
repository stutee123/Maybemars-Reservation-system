import React, { useRef, useState, useEffect } from 'react';

const MaybeMarsMenu = () => {
  const coffeeRef = useRef(null);
  const breakfastRef = useRef(null);
  const brunchRef = useRef(null);
  const dinnerRef = useRef(null);
  
  const [visibleNavLinks, setVisibleNavLinks] = useState([]);

  useEffect(() => {
    const navLinks = ['coffee', 'breakfast', 'brunch', 'dinner'];
    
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

  const menuData = {
    coffee: {
      title: 'COFFEE',
      image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=600&fit=crop",
      items: [
        { name: 'ESPRESSO', price: 'RS 120', description: 'Rich, concentrated coffee shot' },
        { name: 'AMERICANO', price: 'RS 150', description: 'Espresso with hot water' },
        { name: 'CAPPUCCINO', price: 'RS 180', description: 'Espresso with steamed milk and foam' },
        { name: 'LATTE', price: 'RS 200', description: 'Espresso with steamed milk' },
        { name: 'MACCHIATO', price: 'RS 190', description: 'Espresso with a dollop of foamed milk' },
        { name: 'MOCHA', price: 'RS 220', description: 'Espresso with chocolate and steamed milk' },
        { name: 'COLD BREW', price: 'RS 180', description: 'Smooth, cold-extracted coffee' },
        { name: 'FILTER COFFEE', price: 'RS 160', description: 'Traditional pour-over method' }
      ]
    },
    breakfast: {
      title: 'BREAKFAST',
      image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=800&h=600&fit=crop",
      items: [
        { name: 'AVOCADO TOAST', price: 'RS 320', description: 'Sourdough with mashed avocado and herbs' },
        { name: 'EGGS BENEDICT', price: 'RS 450', description: 'Poached eggs with hollandaise sauce' },
        { name: 'PANCAKES', price: 'RS 380', description: 'Fluffy pancakes with maple syrup' },
        { name: 'GRANOLA BOWL', price: 'RS 290', description: 'Homemade granola with yogurt and fruits' },
        { name: 'OMELETTE', price: 'RS 340', description: 'Three-egg omelette with choice of fillings' },
        { name: 'FRENCH TOAST', price: 'RS 360', description: 'Brioche bread with cinnamon and vanilla' },
        { name: 'BREAKFAST BURRITO', price: 'RS 420', description: 'Scrambled eggs, beans, and cheese wrapped' },
        { name: 'SMOOTHIE BOWL', price: 'RS 350', description: 'Acai bowl with fresh fruits and nuts' }
      ]
    },
    brunch: {
      title: 'BRUNCH',
      image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=800&h=600&fit=crop",
      items: [
        { name: 'SHAKSHUKA', price: 'RS 480', description: 'Eggs poached in spiced tomato sauce' },
        { name: 'QUINOA SALAD', price: 'RS 420', description: 'Superfood salad with mixed vegetables' },
        { name: 'BUDDHA BOWL', price: 'RS 520', description: 'Balanced bowl with grains and proteins' },
        { name: 'SALMON BAGEL', price: 'RS 580', description: 'Smoked salmon with cream cheese and capers' },
        { name: 'CHICKEN WRAP', price: 'RS 450', description: 'Grilled chicken with fresh vegetables' },
        { name: 'SOUP OF THE DAY', price: 'RS 320', description: 'Chef\'s special seasonal soup' },
        { name: 'MEZZE PLATTER', price: 'RS 650', description: 'Mediterranean appetizer selection' },
        { name: 'PASTA PRIMAVERA', price: 'RS 480', description: 'Fresh pasta with seasonal vegetables' }
      ]
    },
    dinner: {
      title: 'DINNER',
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
      items: [
        { name: 'GRILLED STEAK', price: 'RS 890', description: 'Premium cut with roasted vegetables' },
        { name: 'FISH CURRY', price: 'RS 680', description: 'Local fish in traditional Nepali spices' },
        { name: 'VEGETABLE RISOTTO', price: 'RS 580', description: 'Creamy arborio rice with seasonal vegetables' },
        { name: 'LAMB CHOPS', price: 'RS 950', description: 'Herb-crusted lamb with mint sauce' },
        { name: 'SEAFOOD PASTA', price: 'RS 720', description: 'Linguine with mixed seafood in garlic sauce' },
        { name: 'CHICKEN TIKKA', price: 'RS 650', description: 'Marinated chicken with basmati rice' },
        { name: 'MUSHROOM STROGANOFF', price: 'RS 520', description: 'Creamy mushroom sauce with pasta' },
        { name: 'BEEF BURGER', price: 'RS 480', description: 'Artisan burger with hand-cut fries' }
      ]
    }
  };

  const MenuSection = ({ sectionKey, data, ref, isEven }) => {
    return (
      <>
        {/* Desktop Layout */}
        <div 
          ref={ref} 
          className="desktop-menu-section"
          style={{
            display: 'flex',
            minHeight: '100vh',
            position: 'relative',
            backgroundColor: '#f5f5f0',
            fontFamily: 'Helvetica, Arial, sans-serif',
            gap: '20px',
            padding: '0 40px'
          }}
        >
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
              // Image on left for even sections (coffee, brunch)
              <div style={{
                width: '70%',
                height: '60%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <div style={{
                  fontSize: '48px',
                  fontWeight: '300',
                  color: '#6b5b4f',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  marginBottom: '10px'
                }}>
                  {data.title}
                </div>
                <div style={{
                  width: '100%',
                  height: '100%',
                  overflow: 'hidden',
                  backgroundColor: '#fff'
                }}>
                  <img 
                    src={data.image}
                    alt={data.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>
              </div>
            ) : (
              // Menu items on left for odd sections (breakfast, dinner)
              <div style={{
                width: '65%',
                maxHeight: '70%',
                overflowY: 'auto',
                padding: '20px 0px 20px 20px',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}>
                <div className="menu-scroll">
                  {data.items.map((item, index) => (
                    <div key={index} style={{
                      marginBottom: '35px',
                      borderBottom: '1px solid #e0e0e0',
                      paddingBottom: '15px'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        marginBottom: '6px'
                      }}>
                        <h3 style={{
                          fontSize: '13px',
                          fontWeight: '400',
                          color: 'black',
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase',
                          margin: '0'
                        }}>
                          {item.name}
                        </h3>
                        <span style={{
                          fontSize: '13px',
                          color: '#6b5b4f',
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase'
                        }}>
                          {item.price}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '11px',
                        color: '#6b5b4f',
                        lineHeight: '1.4',
                        margin: '0',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2px'
                      }}>
                        {item.description}
                      </p>
                    </div>
                  ))}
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
              // Menu items on right for even sections (coffee, brunch)
              <div style={{
                width: '65%',
                maxHeight: '70%',
                overflowY: 'auto',
                padding: '20px 20px 20px 0px',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}>
                <div className="menu-scroll">
                  {data.items.map((item, index) => (
                    <div key={index} style={{
                      marginBottom: '35px',
                      borderBottom: '1px solid #e0e0e0',
                      paddingBottom: '15px'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        marginBottom: '6px'
                      }}>
                        <h3 style={{
                          fontSize: '13px',
                          fontWeight: '400',
                          color: 'black',
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase',
                          margin: '0'
                        }}>
                          {item.name}
                        </h3>
                        <span style={{
                          fontSize: '13px',
                          color: '#6b5b4f',
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase'
                        }}>
                          {item.price}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '11px',
                        color: '#6b5b4f',
                        lineHeight: '1.4',
                        margin: '0',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2px'
                      }}>
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              // Image on right for odd sections (breakfast, dinner)
              <div style={{
                width: '70%',
                height: '60%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <div style={{
                  fontSize: '48px',
                  fontWeight: '300',
                  color: '#6b5b4f',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  marginBottom: '10px'
                }}>
                  {data.title}
                </div>
                <div style={{
                  width: '100%',
                  height: '100%',
                  overflow: 'hidden',
                  backgroundColor: '#fff'
                }}>
                  <img 
                    src={data.image}
                    alt={data.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="mobile-menu-section" style={{ display: 'none' }}>
          <div style={{
            padding: '40px 20px',
            backgroundColor: '#f5f5f0',
            fontFamily: 'Helvetica, Arial, sans-serif'
          }}>
            {/* Section Title */}
            <div style={{
              textAlign: 'center',
              marginBottom: '30px'
            }}>
              <h2 style={{
                fontSize: '32px',
                fontWeight: '300',
                color: '#6b5b4f',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                margin: '0 0 20px 0'
              }}>
                {data.title}
              </h2>
              
              {/* Section Image */}
              <div style={{
                width: '100%',
                height: '250px',
                overflow: 'hidden',
                backgroundColor: '#fff',
                marginBottom: '30px'
              }}>
                <img 
                  src={data.image}
                  alt={data.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
            </div>

            {/* Menu Items */}
            <div style={{ padding: '0 10px' }}>
              {data.items.map((item, index) => (
                <div key={index} style={{
                  marginBottom: '25px',
                  borderBottom: '1px solid #e0e0e0',
                  paddingBottom: '15px'
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    marginBottom: '8px',
                    flexWrap: 'wrap',
                    gap: '5px'
                  }}>
                    <h3 style={{
                      fontSize: '12px',
                      fontWeight: '400',
                      color: 'black',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      margin: '0'
                    }}>
                      {item.name}
                    </h3>
                    <span style={{
                      fontSize: '12px',
                      color: '#6b5b4f',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase'
                    }}>
                      {item.price}
                    </span>
                  </div>
                  <p style={{
                    fontSize: '10px',
                    color: '#6b5b4f',
                    lineHeight: '1.4',
                    margin: '0',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2px'
                  }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      <style>
        {`
          @media (max-width: 768px) {
            .desktop-menu-section {
              display: none !important;
            }
            .mobile-menu-section {
              display: block !important;
            }
            .desktop-nav {
              display: none !important;
            }
            .mobile-nav {
              display: block !important;
            }
          }
          @media (min-width: 769px) {
            .desktop-menu-section {
              display: flex !important;
            }
            .mobile-menu-section {
              display: none !important;
            }
            .desktop-nav {
              display: block !important;
            }
            .mobile-nav {
              display: none !important;
            }
          }
          .menu-scroll::-webkit-scrollbar {
            display: none;
          }
          .mobile-nav-menu {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin-top: 10px;
          }
          .mobile-nav-menu a, .mobile-nav-menu span {
            font-size: 10px;
            text-decoration: none;
            color: black;
            cursor: pointer;
          }
          .mobile-section-nav {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            justify-content: center;
            margin-top: 15px;
          }
          .mobile-section-nav span {
            font-size: 10px;
            color: #6b5b4f;
            cursor: pointer;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
        `}
      </style>

      <div style={{
        fontFamily: 'Helvetica, Arial, sans-serif',
        backgroundColor: '#f5f5f0',
        minHeight: '100vh'
      }}>
        {/* Desktop Navigation */}
        <div className="desktop-nav">
          <div style={{
            position: 'fixed',
            top: '20px',
            left: '20px',
            fontSize: '11px',
            color: 'black',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            zIndex: 1000,
            fontFamily: 'Helvetica, Arial, sans-serif',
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
              <a href="/" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>MAYBE MARS</a>
              <span style={{ cursor: 'pointer', textDecoration: 'underline' }}>MENU</span>
              <span style={{ cursor: 'pointer' }}>RESERVATION</span>
              <a href="/events" style={{ cursor: 'pointer', textDecoration: 'none', color: 'black' }}>LIVE EVENTS</a>
              <span style={{ cursor: 'pointer' }}>CONTACT</span>
            </div>
          </div>

          {/* Menu Section Navigation */}
          <div style={{
            position: 'fixed',
            top: '80px',
            left: '40px',
            fontSize: '11px',
            color: '#6b5b4f',
            letterSpacing: '0.5px',
            textTransform: 'uppercase',
            zIndex: 1000,
            display: 'flex',
            fontFamily: 'Helvetica, Arial, sans-serif',
            gap: '30px'
          }}>
            <span
              onClick={() => scrollToSection(coffeeRef)}
              style={{ 
                cursor: 'pointer', 
                color: '#6b5b4f',
                opacity: visibleNavLinks.includes('coffee') ? 1 : 0,
                transform: visibleNavLinks.includes('coffee') ? 'translateY(0)' : 'translateY(10px)',
                transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
              }}
            >
              COFFEE
            </span>
            <span
              onClick={() => scrollToSection(breakfastRef)}
              style={{ 
                cursor: 'pointer', 
                color: '#6b5b4f',
                opacity: visibleNavLinks.includes('breakfast') ? 1 : 0,
                transform: visibleNavLinks.includes('breakfast') ? 'translateY(0)' : 'translateY(10px)',
                transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
              }}
            >
              BREAKFAST
            </span>
            <span
              onClick={() => scrollToSection(brunchRef)}
              style={{ 
                cursor: 'pointer', 
                color: '#6b5b4f',
                opacity: visibleNavLinks.includes('brunch') ? 1 : 0,
                transform: visibleNavLinks.includes('brunch') ? 'translateY(0)' : 'translateY(10px)',
                transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
              }}
            >
              BRUNCH
            </span>
            <span
              onClick={() => scrollToSection(dinnerRef)}
              style={{ 
                cursor: 'pointer', 
                color: '#6b5b4f',
                opacity: visibleNavLinks.includes('dinner') ? 1 : 0,
                transform: visibleNavLinks.includes('dinner') ? 'translateY(0)' : 'translateY(10px)',
                transition: 'opacity 0.6s ease-out, transform 0.6s ease-out'
              }}
            >
              DINNER
            </span>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="mobile-nav" style={{ display: 'none' }}>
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
              <a href="/">MAYBE MARS</a>
              <span style={{ textDecoration: 'underline' }}>MENU</span>
              <span>RESERVATION</span>
              <a href="/events">LIVE EVENTS</a>
              <span>CONTACT</span>
            </div>
            <div className="mobile-section-nav">
              <span onClick={() => scrollToSection(coffeeRef)}>COFFEE</span>
              <span onClick={() => scrollToSection(breakfastRef)}>BREAKFAST</span>
              <span onClick={() => scrollToSection(brunchRef)}>BRUNCH</span>
              <span onClick={() => scrollToSection(dinnerRef)}>DINNER</span>
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        <div>
          {/* First section with navigation - Coffee */}
          <div 
            ref={coffeeRef} 
            className="desktop-menu-section"
            style={{
              display: 'flex',
              minHeight: '100vh',
              position: 'relative',
              backgroundColor: '#f5f5f0',
              fontFamily: 'Helvetica, Arial, sans-serif',
              gap: '20px',
              padding: '0 40px'
            }}
          >
            {/* Left Column - Coffee Image */}
            <div style={{
              width: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              padding: '0 40px'
            }}>
              <div style={{
                width: '70%',
                height: '60%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
              }}>
                <div style={{
                  fontSize: '48px',
                  fontWeight: '300',
                  color: '#6b5b4f',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  marginBottom: '10px'
                }}>
                  {menuData.coffee.title}
                </div>
                <div style={{
                  width: '100%',
                  height: '100%',
                  overflow: 'hidden',
                  backgroundColor: '#fff'
                }}>
                  <img 
                    src={menuData.coffee.image}
                    alt={menuData.coffee.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Coffee Menu */}
            <div style={{
              width: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              position: 'relative',
              padding: '0 40px'
            }}>
              <div style={{
                width: '65%',
                maxHeight: '70%',
                overflowY: 'auto',
                padding: '20px 20px 20px 0px',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}>
                <div className="menu-scroll">
                  {menuData.coffee.items.map((item, index) => (
                    <div key={index} style={{
                      marginBottom: '35px',
                      borderBottom: '1px solid #e0e0e0',
                      paddingBottom: '15px'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                        marginBottom: '6px'
                      }}>
                        <h3 style={{
                          fontSize: '13px',
                          fontWeight: '400',
                          color: 'black',
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase',
                          margin: '0'
                        }}>
                          {item.name}
                        </h3>
                        <span style={{
                          fontSize: '13px',
                          color: '#6b5b4f',
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase'
                        }}>
                          {item.price}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '11px',
                        color: '#6b5b4f',
                        lineHeight: '1.4',
                        margin: '0',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2px'
                      }}>
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Coffee Section */}
          <div className="mobile-menu-section" style={{ display: 'none' }} ref={coffeeRef}>
            <div style={{
              padding: '40px 20px',
              backgroundColor: '#f5f5f0',
              fontFamily: 'Helvetica, Arial, sans-serif'
            }}>
              <div style={{
                textAlign: 'center',
                marginBottom: '30px'
              }}>
                <h2 style={{
                  fontSize: '32px',
                  fontWeight: '300',
                  color: '#6b5b4f',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  margin: '0 0 20px 0'
                }}>
                  {menuData.coffee.title}
                </h2>
                
                <div style={{
                  width: '100%',
                  height: '250px',
                  overflow: 'hidden',
                  backgroundColor: '#fff',
                  marginBottom: '30px'
                }}>
                  <img 
                    src={menuData.coffee.image}
                    alt={menuData.coffee.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                </div>
              </div>

              <div style={{ padding: '0 10px' }}>
                {menuData.coffee.items.map((item, index) => (
                  <div key={index} style={{
                    marginBottom: '25px',
                    borderBottom: '1px solid #e0e0e0',
                    paddingBottom: '15px'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      marginBottom: '8px',
                      flexWrap: 'wrap',
                      gap: '5px'
                    }}>
                      <h3 style={{
                        fontSize: '12px',
                        fontWeight: '400',
                        color: 'black',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                        margin: '0'
                      }}>
                        {item.name}
                      </h3>
                      <span style={{
                        fontSize: '12px',
                        color: '#6b5b4f',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase'
                      }}>
                        {item.price}
                      </span>
                    </div>
                    <p style={{
                      fontSize: '10px',
                      color: '#6b5b4f',
                      lineHeight: '1.4',
                      margin: '0',
                      textTransform: 'uppercase',
                      letterSpacing: '0.2px'
                    }}>
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <MenuSection 
            sectionKey="breakfast" 
            data={menuData.breakfast} 
            ref={breakfastRef} 
            isEven={false} 
          />
          <MenuSection 
            sectionKey="brunch" 
            data={menuData.brunch} 
            ref={brunchRef} 
            isEven={true} 
          />
          <MenuSection 
            sectionKey="dinner" 
            data={menuData.dinner} 
            ref={dinnerRef} 
            isEven={false} 
          />
        </div>
      </div>
    </>
  );
};

export default MaybeMarsMenu;