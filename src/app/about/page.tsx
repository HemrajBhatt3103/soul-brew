import Link from "next/link";

const timeline = [
  {
    year: "2018",
    title: "The Beginning",
    description: "Soul Brew Coffee was born from a simple idea: create a space where coffee lovers could connect and community could thrive."
  },
  {
    year: "2019",
    title: "First Location Opens",
    description: "Our flagship Downtown location opened its doors, quickly becoming a neighborhood favorite."
  },
  {
    year: "2020",
    title: "Community Support",
    description: "During challenging times, we strengthened our community bonds and expanded our outreach programs."
  },
  {
    year: "2021",
    title: "Expansion Begins",
    description: "We opened our second location in the Arts District, bringing our unique vibe to a new community."
  },
  {
    year: "2022",
    title: "Award Recognition",
    description: "Recognized as 'Best Coffee Shop' and 'Community Favorite' by local publications."
  },
  {
    year: "2023",
    title: "Sustainable Future",
    description: "Launched our sustainability initiative and committed to 100% ethically sourced coffee."
  },
  {
    year: "2024",
    title: "Continued Growth",
    description: "Now with four locations and a thriving online community, Soul Brew continues to grow."
  }
];

const values = [
  {
    icon: "❤️",
    title: "Community First",
    description: "We believe coffee is more than a drink – it's a catalyst for connection and community building."
  },
  {
    icon: "🌿",
    title: "Sustainability",
    description: "From bean to cup, we're committed to environmentally responsible practices and ethical sourcing."
  },
  {
    icon: "🏆",
    title: "Quality Excellence",
    description: "Every cup is crafted with precision, passion, and the finest ingredients available."
  },
  {
    icon: "👥",
    title: "Inclusive Space",
    description: "Everyone is welcome at Soul Brew. We create environments where all people feel valued and respected."
  }
];

const team = [
  {
    name: "Sarah Mitchell",
    role: "Founder & CEO",
    bio: "Coffee enthusiast with a passion for community building and sustainable business practices.",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Marcus Rodriguez",
    role: "Head Roaster",
    bio: "Master roaster with 15+ years of experience crafting the perfect coffee profiles.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Emily Chen",
    role: "Creative Director",
    bio: "Designs the Soul Brew experience from café ambiance to brand storytelling.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "David Thompson",
    role: "Community Manager",
    bio: "Connects Soul Brew with local organizations and fosters community partnerships.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
  }
];

const pressMentions = [
  {
    publication: "Coffee Weekly",
    title: "Soul Brew: Redefining the Coffee Experience",
    excerpt: "A masterclass in community building through exceptional coffee and genuine hospitality.",
    date: "March 2024",
    url: "#",
    logo: "☕"
  },
  {
    publication: "Urban Eats Magazine",
    title: "The Soul Brew Phenomenon",
    excerpt: "How this local coffee shop became a community institution and industry leader.",
    date: "February 2024",
    url: "#",
    logo: "🍽️"
  },
  {
    publication: "Local Business Journal",
    title: "Sustainable Success: Soul Brew's Green Initiative",
    excerpt: "Leading the way in environmentally responsible coffee retail and community engagement.",
    date: "January 2024",
    url: "#",
    logo: "📰"
  },
  {
    publication: "Downtown Times",
    title: "Heart of the Community",
    excerpt: "Soul Brew Coffee exemplifies how local businesses can create meaningful community impact.",
    date: "December 2023",
    url: "#",
    logo: "🏙️"
  }
];

const stats = [
  { label: "Happy Customers", value: "50K+", icon: "👥" },
  { label: "Coffee Served Daily", value: "1000+", icon: "☕" },
  { label: "Community Events", value: "200+", icon: "📅" },
  { label: "Sustainable Practices", value: "100%", icon: "♻️" }
];

export default function AboutPage() {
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
            About Soul Brew Coffee
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            color: '#FAF5F0',
            maxWidth: '48rem',
            margin: '0 auto',
            lineHeight: 1.6,
            opacity: 0.9
          }}>
            More than just a coffee shop – we're a community dedicated to exceptional coffee experiences, 
            meaningful connections, and sustainable practices that nourish both people and planet.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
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
            maxWidth: '64rem',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <h2 style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 700,
              color: '#4A2C2A',
              marginBottom: '2rem'
            }}>
              Our Mission
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              lineHeight: 1.6,
              marginBottom: '3rem',
              fontWeight: 500
            }}>
              At Soul Brew Coffee, we believe that great coffee has the power to bring people together, 
              inspire creativity, and build stronger communities. Our mission is to create exceptional 
              coffee experiences while fostering connections, supporting sustainable practices, and 
              making a positive impact in every community we serve.
            </p>
            <div style={{
              display: 'grid',
              mdGridTemplateColumns: 'repeat(2, 1fr)',
              lgGridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.5rem',
              marginTop: '3rem'
            }}>
              {stats.map((stat, index) => (
                <div key={index} style={{
                  textAlign: 'center',
                  padding: '1.5rem',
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
                    fontSize: '2rem',
                    marginBottom: '0.75rem',
                    color: '#E1B24B'
                  }}>
                    {stat.icon}
                  </div>
                  <div style={{
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: '#4A2C2A',
                    marginBottom: '0.5rem'
                  }}>
                    {stat.value}
                  </div>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#4A4A4A',
                    fontWeight: 500
                  }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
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
              Our Journey
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              From a single idea to a thriving community of coffee lovers
            </p>
          </div>
          
          <div style={{
            maxWidth: '64rem',
            margin: '0 auto'
          }}>
            <div style={{
              position: 'relative'
            }}>
              {/* Timeline line */}
              <div style={{
                position: 'absolute',
                left: '2rem',
                top: 0,
                bottom: 0,
                width: '0.125rem',
                backgroundColor: '#E1B24B'
              }}></div>
              
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '3rem'
              }}>
                {timeline.map((item, index) => (
                  <div key={index} style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'flex-start'
                  }}>
                    <div style={{
                      position: 'absolute',
                      left: '1.5rem',
                      width: '1rem',
                      height: '1rem',
                      backgroundColor: '#E1B24B',
                      borderRadius: '50%',
                      border: '0.25rem solid #FAF5F0',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}></div>
                    <div style={{
                      marginLeft: '5rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        marginBottom: '0.5rem'
                      }}>
                        <div style={{
                          backgroundColor: '#E1B24B',
                          color: '#4A2C2A',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}>
                          {item.year}
                        </div>
                        <h3 style={{
                          fontFamily: "'Lora', serif",
                          fontSize: '1.25rem',
                          fontWeight: 600,
                          color: '#4A2C2A'
                        }}>
                          {item.title}
                        </h3>
                      </div>
                      <p style={{
                        color: '#4A4A4A',
                        lineHeight: 1.625,
                        fontWeight: 500
                      }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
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
              Our Values
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              The principles that guide everything we do at Soul Brew
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            mdGridTemplateColumns: 'repeat(2, 1fr)',
            lgGridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {values.map((value, index) => (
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
                  {value.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Lora', serif",
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: '#4A2C2A',
                  marginBottom: '0.5rem'
                }}>
                  {value.title}
                </h3>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#4A4A4A',
                  lineHeight: 1.625,
                  fontWeight: 500
                }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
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
              Meet the Team
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              The passionate individuals behind Soul Brew Coffee
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            mdGridTemplateColumns: 'repeat(2, 1fr)',
            lgGridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {team.map((member, index) => (
              <div key={index} style={{
                textAlign: 'center',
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
                  backgroundImage: `url('${member.image}')`
                }} />
                <div style={{
                  padding: '1.5rem'
                }}>
                  <h3 style={{
                    fontFamily: "'Lora', serif",
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#4A2C2A',
                    marginBottom: '0.25rem'
                  }}>
                    {member.name}
                  </h3>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#E1B24B',
                    fontWeight: 600,
                    marginBottom: '0.75rem'
                  }}>
                    {member.role}
                  </p>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#4A4A4A',
                    lineHeight: 1.625,
                    fontWeight: 500
                  }}>
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Mentions */}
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
              Press & Recognition
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              Featured in leading publications for our excellence and community impact
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            mdGridTemplateColumns: 'repeat(2, 1fr)',
            gap: '2rem',
            maxWidth: '80rem',
            margin: '0 auto'
          }}>
            {pressMentions.map((press, index) => (
              <div key={index} style={{
                border: '1px solid rgba(74, 44, 42, 0.2)',
                borderRadius: '0.5rem',
                backgroundColor: 'white',
                transition: 'all 0.3s ease'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.boxShadow = 'none';
              }}>
                <div style={{
                  padding: '1.5rem'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem'
                  }}>
                    <div style={{
                      width: '5rem',
                      height: '3rem',
                      backgroundColor: 'rgba(74, 44, 42, 0.1)',
                      borderRadius: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <span style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: '#4A2C2A',
                        textAlign: 'center'
                      }}>
                        {press.logo}
                      </span>
                    </div>
                    <div style={{
                      flex: 1
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.5rem'
                      }}>
                        <h3 style={{
                          fontWeight: 600,
                          fontSize: '1.125rem',
                          color: '#4A2C2A',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap'
                        }}>
                          {press.title}
                        </h3>
                        <div style={{
                          display: 'inline-block',
                          padding: '0.25rem 0.75rem',
                          border: '1px solid #4A2C2A',
                          color: '#4A2C2A',
                          borderRadius: '0.375rem',
                          fontSize: '0.75rem',
                          fontWeight: 600
                        }}>
                          {press.date}
                        </div>
                      </div>
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#4A4A4A',
                        marginBottom: '0.75rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        fontWeight: 500
                      }}>
                        {press.excerpt}
                      </p>
                      <Link 
                        href={press.url}
                        style={{
                          color: '#E1B24B',
                          textDecoration: 'none',
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          transition: 'color 0.3s ease',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.color = 'rgba(225, 178, 75, 0.8)'}
                        onMouseOut={(e) => e.currentTarget.style.color = '#E1B24B'}
                      >
                        Read Article →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{
        padding: '5rem 0',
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
            Join the Soul Brew Community
          </h2>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            maxWidth: '42rem',
            margin: '0 auto',
            opacity: 0.9
          }}>
            Experience the difference that passion, quality, and community can make in every cup
          </p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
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
                backgroundColor: '#E1B24B',
                color: '#4A2C2A',
                borderRadius: '0.5rem',
                transition: 'all 0.3s ease',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}
            >
              📍 Visit a Location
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
              📧 Join Our Newsletter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}