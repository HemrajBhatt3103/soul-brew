"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      fontFamily: 'Inter, system-ui, sans-serif',
      backgroundColor: '#FAF5F0',
      color: '#333333'
    }}>
      
      {/* Hero Section */}
      <section style={{
        position: 'relative',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.8))',
          zIndex: 10
        }} />
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
        
        <div style={{
          position: 'relative',
          zIndex: 20,
          textAlign: 'center',
          color: 'white',
          padding: '0 1rem',
          maxWidth: '56rem',
          margin: '0 auto'
        }}>
          <h1 style={{
            fontFamily: "'Lora', serif",
            fontSize: 'clamp(2rem, 8vw, 4rem)',
            fontWeight: 700,
            marginBottom: '1.5rem',
            lineHeight: 1.1,
            color: 'white',
            textShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}>
            Soul Brew Coffee & Brunch
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            color: '#FAF5F0',
            maxWidth: '42rem',
            margin: '0 auto 2rem',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
          }}>
            Where every cup tells a story and every meal feeds the soul
          </p>
          
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Link 
              href="/order-food" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                fontSize: '1.125rem',
                fontWeight: 600,
                textDecoration: 'none',
                backgroundColor: '#E1B24B',
                color: '#4A2C2A',
                borderRadius: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}
            >
              ☕ Order Food
            </Link>
            <Link 
              href="/locations" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                fontSize: '1.125rem',
                fontWeight: 600,
                textDecoration: 'none',
                backgroundColor: 'transparent',
                color: 'white',
                border: '2px solid white',
                borderRadius: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#4A2C2A';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'white';
              }}
            >
              📍 Find a Location
            </Link>
            <Link 
              href="/shop" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                fontSize: '1.125rem',
                fontWeight: 600,
                textDecoration: 'none',
                backgroundColor: 'transparent',
                color: 'white',
                border: '2px solid white',
                borderRadius: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.color = '#4A2C2A';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'white';
              }}
            >
              🛒 Shop Online
            </Link>
          </div>
        </div>
        
        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'white',
          animation: 'bounce 2s infinite'
        }}>
          🕐
        </div>
      </section>

      {/* Features Section */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: '#FAF5F0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 700,
              color: '#4A2C2A',
              marginBottom: '1rem'
            }}>
              Why Choose Soul Brew?
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              We're more than just a coffee shop – we're a community dedicated to exceptional experiences
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                icon: '🌿',
                title: "Sustainably Sourced",
                description: "We partner with ethical farmers who share our commitment to quality and sustainability."
              },
              {
                icon: '🏆',
                title: "Award Winning",
                description: "Recognized for our exceptional coffee blends and innovative brunch menu."
              },
              {
                icon: '👥',
                title: "Community Focused",
                description: "A gathering place where coffee lovers connect and create memories together."
              }
            ].map((feature, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '2rem',
                border: 'none',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                borderRadius: '0.5rem',
                backgroundColor: 'white',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}>
                <div style={{
                  width: '4rem',
                  height: '4rem',
                  backgroundColor: 'rgba(225, 178, 75, 0.2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                  fontSize: '2rem'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Lora', serif",
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#4A2C2A',
                  marginBottom: '1rem'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  color: '#4A4A4A',
                  lineHeight: 1.625,
                  fontWeight: 500
                }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coffee & Brunch Section */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            display: 'grid',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div style={{
              display: 'grid',
              gap: '2rem'
            }}>
              <h2 style={{
                fontFamily: "'Lora', serif",
                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                fontWeight: 700,
                color: '#4A2C2A',
                marginBottom: '1rem'
              }}>
                Coffee and Brunch
              </h2>
              <p style={{
                fontSize: '1.125rem',
                color: '#4A4A4A',
                marginBottom: '1.5rem',
                lineHeight: 1.625,
                fontWeight: 500
              }}>
                Start your day with our expertly crafted coffee, sourced from the finest beans around the world. 
                Our baristas are passionate about creating the perfect cup, whether you prefer a classic espresso 
                or something more adventurous.
              </p>
              <p style={{
                fontSize: '1.125rem',
                color: '#4A4A4A',
                marginBottom: '2rem',
                lineHeight: 1.625,
                fontWeight: 500
              }}>
                Our brunch menu features locally-sourced ingredients and creative dishes that will satisfy any craving. 
                From avocado toast to gourmet pancakes, every dish is made with love and attention to detail.
              </p>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
              }}>
                <Link 
                  href="/coffee-brunch" 
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    backgroundColor: '#4A2C2A',
                    color: '#FAF5F0',
                    borderRadius: '0.5rem',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(74, 44, 42, 0.9)'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#4A2C2A'}
                >
                  View Menu
                </Link>
                <Link 
                  href="/order-food" 
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    backgroundColor: 'transparent',
                    color: '#4A2C2A',
                    border: '2px solid #4A2C2A',
                    borderRadius: '0.5rem',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#4A2C2A';
                    e.currentTarget.style.color = '#FAF5F0';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#4A2C2A';
                  }}
                >
                  Order Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: '#FAF5F0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem'
          }}>
            <h2 style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 700,
              color: '#4A2C2A',
              marginBottom: '1rem'
            }}>
              Featured Products
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto 2rem',
              fontWeight: 500
            }}>
              Take the Soul Brew experience home with our curated selection of coffee beans, merchandise, and brewing equipment
            </p>
            <Link 
              href="/shop" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.75rem 1.5rem',
                fontSize: '1rem',
                fontWeight: 600,
                textDecoration: 'none',
                backgroundColor: 'transparent',
                color: '#4A2C2A',
                border: '2px solid #4A2C2A',
                borderRadius: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#4A2C2A';
                e.currentTarget.style.color = '#FAF5F0';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#4A2C2A';
              }}
            >
              View All Products
            </Link>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            {[
              {
                name: "Ethiopian Yirgacheffe",
                description: "Single origin coffee with floral notes and bright acidity",
                price: 18.99,
                badge: "Best Seller",
                image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              },
              {
                name: "Soul Brew Mug",
                description: "Ceramic mug with our signature logo",
                price: 24.99,
                badge: "New",
                image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              },
              {
                name: "Colombian Supremo",
                description: "Rich, full-bodied coffee with chocolate undertones",
                price: 16.99,
                image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              },
              {
                name: "Brew Kit",
                description: "Complete home brewing starter kit",
                price: 89.99,
                badge: "Limited",
                image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
              }
            ].map((product) => (
              <div key={product.name} style={{
                overflow: 'hidden',
                border: '1px solid rgba(74, 44, 42, 0.2)',
                borderRadius: '0.5rem',
                backgroundColor: 'white',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <div style={{
                  aspectRatio: '1 / 1',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative',
                  backgroundImage: `url('${product.image}')`,
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                  {product.badge && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      backgroundColor: '#E1B24B',
                      color: '#4A2C2A',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}>
                      {product.badge}
                    </div>
                  )}
                </div>
                <div style={{
                  padding: '1.5rem'
                }}>
                  <h3 style={{
                    fontWeight: 600,
                    fontSize: '1.125rem',
                    color: '#4A2C2A',
                    marginBottom: '0.5rem'
                  }}>
                    {product.name}
                  </h3>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#4A4A4A',
                    marginBottom: '1rem',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    fontWeight: 500
                  }}>
                    {product.description}
                  </p>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <span style={{
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: '#4A2C2A'
                    }}>
                      ${product.price}
                    </span>
                    <button style={{
                      padding: '0.5rem',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      backgroundColor: 'transparent',
                      color: '#4A2C2A',
                      border: '2px solid #4A2C2A',
                      borderRadius: '0.375rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = '#4A2C2A';
                      e.currentTarget.style.color = '#FAF5F0';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#4A2C2A';
                    }}>
                      🛒
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: '#4A2C2A',
        color: '#FAF5F0'
      }}>
        <div style={{
          maxWidth: '56rem',
          margin: '0 auto',
          padding: '0 1rem',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontFamily: "'Lora', serif",
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 700,
            marginBottom: '1rem'
          }}>
            Ready to Experience Soul Brew?
          </h2>
          <p style={{
            fontSize: '1.125rem',
            marginBottom: '2rem',
            opacity: 0.9
          }}>
            Join us for a cup of perfectly crafted coffee and a brunch that will nourish your soul. 
            Visit one of our locations or order online for delivery.
          </p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Link 
              href="/order-food" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                fontSize: '1.125rem',
                fontWeight: 600,
                textDecoration: 'none',
                backgroundColor: '#E1B24B',
                color: '#4A2C2A',
                borderRadius: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}
            >
              ☕ Order Now
            </Link>
            <Link 
              href="/locations" 
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1rem 2rem',
                fontSize: '1.125rem',
                fontWeight: 600,
                textDecoration: 'none',
                backgroundColor: 'transparent',
                color: '#FAF5F0',
                border: '2px solid #FAF5F0',
                borderRadius: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#FAF5F0';
                e.currentTarget.style.color = '#4A2C2A';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#FAF5F0';
              }}
            >
              📍 Find Us
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          40% {
            transform: translateX(-50%) translateY(-10px);
          }
          60% {
            transform: translateX(-50%) translateY(-5px);
          }
        }
        
        @media (min-width: 768px) {
          div > section > div:last-child {
            flex-direction: row;
          }
          
          div > section:nth-child(3) > div {
            grid-template-columns: 1fr 1fr;
          }
        }
      `}</style>
    </div>
  );
}