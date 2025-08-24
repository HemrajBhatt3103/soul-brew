import Link from "next/link";

const locations = [
  {
    id: 1,
    name: "Downtown Soul Brew",
    address: "123 Main Street, Downtown, NY 10001",
    phone: "(555) 123-4567",
    hours: {
      weekday: "6:00 AM - 8:00 PM",
      weekend: "7:00 AM - 9:00 PM"
    },
    features: ["Drive-thru", "WiFi", "Outdoor Seating"],
    coordinates: { lat: 40.7128, lng: -74.0060 },
    rating: 4.8,
    isFlagship: true
  },
  {
    id: 2,
    name: "Arts District Soul Brew",
    address: "456 Creative Avenue, Arts District, NY 10002",
    phone: "(555) 234-5678",
    hours: {
      weekday: "7:00 AM - 7:00 PM",
      weekend: "8:00 AM - 8:00 PM"
    },
    features: ["Art Gallery", "Live Music", "Pet Friendly"],
    coordinates: { lat: 40.7580, lng: -73.9855 },
    rating: 4.9
  },
  {
    id: 3,
    name: "Riverside Soul Brew",
    address: "789 River Road, Riverside, NY 10003",
    phone: "(555) 345-6789",
    hours: {
      weekday: "6:30 AM - 6:00 PM",
      weekend: "7:30 AM - 7:00 PM"
    },
    features: ["River View", "Bike Parking", "Meeting Room"],
    coordinates: { lat: 40.7505, lng: -73.9934 },
    rating: 4.7
  },
  {
    id: 4,
    name: "University Soul Brew",
    address: "321 Campus Drive, University Area, NY 10004",
    phone: "(555) 456-7890",
    hours: {
      weekday: "5:30 AM - 10:00 PM",
      weekend: "6:30 AM - 10:00 PM"
    },
    features: ["Study Space", "Late Night", "Student Discount"],
    coordinates: { lat: 40.7282, lng: -73.9942 },
    rating: 4.6
  }
];

const featureIcons = {
  "Drive-thru": "🚗",
  "WiFi": "📶",
  "Outdoor Seating": "🪑",
  "Art Gallery": "🎨",
  "Live Music": "🎵",
  "Pet Friendly": "🐕",
  "River View": "🌊",
  "Bike Parking": "🚲",
  "Meeting Room": "🏢",
  "Study Space": "📚",
  "Late Night": "🌙",
  "Student Discount": "🎓"
};

export default function LocationsPage() {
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
        backgroundColor: '#4A2C2A',
        color: '#FAF5F0',
        padding: '5rem 0',
        backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontFamily: "'Lora', serif",
            fontSize: 'clamp(2rem, 8vw, 4rem)',
            fontWeight: 700,
            marginBottom: '1.5rem',
            color: '#FAF5F0',
            textShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}>
            Visit Our Locations
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            color: '#FAF5F0',
            maxWidth: '42rem',
            margin: '0 auto',
            opacity: 0.9
          }}>
            Find your nearest Soul Brew Coffee and experience our signature blends and brunch menu
          </p>
        </div>
      </section>

      {/* Interactive Map Section */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            <h2 style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 700,
              color: '#4A2C2A',
              marginBottom: '1rem'
            }}>
              Find Us on the Map
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              fontWeight: 500
            }}>
              Click on location pins to see details and get directions
            </p>
          </div>
          
          {/* Map Placeholder */}
          <div style={{
            position: 'relative',
            height: '24rem',
            background: 'linear-gradient(to bottom right, rgba(74, 44, 42, 0.1), rgba(225, 178, 75, 0.1))',
            borderRadius: '1rem',
            overflow: 'hidden',
            border: '2px dashed ' + 'rgba(74, 44, 42, 0.2)'
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                textAlign: 'center'
              }}>
                <div style={{
                  fontSize: '4rem',
                  color: '#4A2C2A',
                  marginBottom: '1rem'
                }}>
                  📍
                </div>
                <h3 style={{
                  fontFamily: "'Lora', serif",
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#4A2C2A',
                  marginBottom: '0.5rem'
                }}>
                  Interactive Map
                </h3>
                <p style={{
                  color: '#4A4A4A'
                }}>
                  Map integration would be implemented here
                </p>
                <div style={{
                  marginTop: '1rem',
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '1rem'
                }}>
                  {locations.map((location, index) => (
                    <div
                      key={location.id}
                      style={{
                        width: '1rem',
                        height: '1rem',
                        backgroundColor: '#E1B24B',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        transition: 'transform 0.3s ease'
                      }}
                      title={location.name}
                      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.25)'}
                      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Cards */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: '#FAF5F0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            <h2 style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 700,
              color: '#4A2C2A',
              marginBottom: '1rem'
            }}>
              Our Cafés
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              fontWeight: 500
            }}>
              Each location has its own unique character and charm
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {locations.map((location) => (
              <div key={location.id} style={{
                overflow: 'hidden',
                border: '1px solid rgba(74, 44, 42, 0.2)',
                borderRadius: '0.5rem',
                backgroundColor: 'white',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <div style={{
                  background: 'linear-gradient(to right, #4A2C2A, rgba(74, 44, 42, 0.9))',
                  color: '#FAF5F0',
                  padding: '1.5rem',
                  paddingBottom: '1rem'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between'
                  }}>
                    <div>
                      <h3 style={{
                        fontFamily: "'Lora', serif",
                        fontSize: '1.5rem',
                        fontWeight: 600,
                        marginBottom: '0.5rem'
                      }}>
                        {location.name}
                      </h3>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.875rem'
                      }}>
                        <span>⭐</span>
                        <span>{location.rating}</span>
                        {location.isFlagship && (
                          <div style={{
                            backgroundColor: '#E1B24B',
                            color: '#4A2C2A',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '9999px',
                            fontSize: '0.75rem',
                            fontWeight: 600
                          }}>
                            Flagship Store
                          </div>
                        )}
                      </div>
                    </div>
                    <div style={{
                      fontSize: '2rem'
                    }}>
                      ☕
                    </div>
                  </div>
                </div>
                
                <div style={{
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem'
                }}>
                  {/* Address */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem'
                  }}>
                    <div style={{
                      color: '#4A2C2A',
                      marginTop: '0.25rem',
                      flexShrink: 0
                    }}>
                      📍
                    </div>
                    <div>
                      <p style={{ color: '#4A4A4A' }}>{location.address}</p>
                    </div>
                  </div>
                  
                  {/* Phone */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <div style={{
                      color: '#4A2C2A',
                      flexShrink: 0
                    }}>
                      📞
                    </div>
                    <p style={{ color: '#4A4A4A' }}>{location.phone}</p>
                  </div>
                  
                  {/* Hours */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem'
                  }}>
                    <div style={{
                      color: '#4A2C2A',
                      marginTop: '0.25rem',
                      flexShrink: 0
                    }}>
                      🕐
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, color: '#4A2C2A' }}>Hours</p>
                      <p style={{ fontSize: '0.875rem', color: '#4A4A4A' }}>Mon-Fri: {location.hours.weekday}</p>
                      <p style={{ fontSize: '0.875rem', color: '#4A4A4A' }}>Sat-Sun: {location.hours.weekend}</p>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div>
                    <p style={{ fontWeight: 600, color: '#4A2C2A', marginBottom: '0.5rem' }}>Features</p>
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.5rem'
                    }}>
                      {location.features.map((feature) => (
                        <div 
                          key={feature} 
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            padding: '0.25rem 0.75rem',
                            border: '1px solid #4A2C2A',
                            color: '#4A2C2A',
                            borderRadius: '0.375rem',
                            fontSize: '0.75rem',
                            fontWeight: 600
                          }}
                        >
                          <span style={{ fontSize: '0.75rem' }}>
                            {featureIcons[feature as keyof typeof featureIcons]}
                          </span>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    smFlexDirection: 'row',
                    gap: '0.75rem',
                    paddingTop: '1rem'
                  }}>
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
                        backgroundColor: '#E1B24B',
                        color: '#4A2C2A',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        flex: 1
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}
                    >
                      Order Now
                    </Link>
                    <button style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.75rem 1.5rem',
                      fontSize: '1rem',
                      fontWeight: '600',
                      backgroundColor: 'transparent',
                      color: '#4A2C2A',
                      border: '1px solid #4A2C2A',
                      borderRadius: '0.5rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      flex: 1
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
                      Get Directions
                    </button>
                  </div>
                  
                  {/* Catering Link */}
                  <div style={{
                    textAlign: 'center',
                    paddingTop: '0.5rem'
                  }}>
                    <Link 
                      href="/contact"
                      style={{
                        color: '#E1B24B',
                        textDecoration: 'none',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        transition: 'color 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.color = 'rgba(225, 178, 75, 0.8)'}
                      onMouseOut={(e) => e.currentTarget.style.color = '#E1B24B'}
                    >
                      Catering Inquiries →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catering Section */}
      <section style={{
        padding: '4rem 0',
        backgroundColor: '#4A2C2A',
        color: '#FAF5F0',
        backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontFamily: "'Lora', serif",
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 700,
            marginBottom: '1.5rem'
          }}>
            Catering Services
          </h2>
          <p style={{
            fontSize: '1.125rem',
            marginBottom: '2rem',
            maxWidth: '42rem',
            margin: '0 auto',
            opacity: 0.9
          }}>
            Let Soul Brew Coffee cater your next event. From corporate meetings to special celebrations, 
            we bring the same quality and service to you.
          </p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Link 
              href="/contact"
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
              Learn More About Catering
            </Link>
            <Link 
              href="/contact"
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
              Contact Catering Team
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}