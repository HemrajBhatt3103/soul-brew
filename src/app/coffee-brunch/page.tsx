"use client";

import Link from "next/link";

const coffeeHighlights = [
  {
    id: 1,
    name: "Signature Espresso Blend",
    description: "Our exclusive house blend featuring beans from Ethiopia, Colombia, and Guatemala",
    price: 3.50,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badge: "House Favorite",
    notes: "Rich, chocolatey, with hints of caramel"
  },
  {
    id: 2,
    name: "Single Origin Ethiopian Yirgacheffe",
    description: "Light roast with floral notes and bright acidity",
    price: 4.50,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badge: "Single Origin",
    notes: "Floral, citrus, tea-like body"
  },
  {
    id: 3,
    name: "Cold Brew Concentrate",
    description: "Smooth, less acidic cold brew perfect for any time of day",
    price: 4.00,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badge: "Cold Brew",
    notes: "Smooth, chocolatey, low acidity"
  }
];

const brunchHighlights = [
  {
    id: 1,
    name: "Soul Brew Breakfast Bowl",
    description: "Quinoa bowl with roasted vegetables, avocado, poached egg, and tahini dressing",
    price: 14.00,
    image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badge: "Healthy Choice",
    vegetarian: true,
    glutenFree: true
  },
  {
    id: 2,
    name: "Eggs Benedict Royale",
    description: "Poached eggs on English muffin with smoked salmon and hollandaise",
    price: 16.00,
    image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badge: "Chef's Special"
  },
  {
    id: 3,
    name: "Artisan Pancake Stack",
    description: "Three fluffy pancakes with seasonal berries and maple syrup",
    price: 12.00,
    image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badge: "Sweet Treat"
  }
];

const healthyOptions = [
  {
    id: 1,
    name: "Green Smoothie Bowl",
    description: "Spinach, banana, mango, and almond milk topped with granola and fresh fruit",
    price: 10.00,
    image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badges: ["Vegan", "Gluten-Free"]
  },
  {
    id: 2,
    name: "Avocado Toast Deluxe",
    description: "Multigrain bread with smashed avocado, microgreens, and cherry tomatoes",
    price: 11.00,
    image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badges: ["Vegetarian", "Healthy"]
  },
  {
    id: 3,
    name: "Mediterranean Wrap",
    description: "Hummus, grilled vegetables, and feta in whole wheat wrap",
    price: 9.00,
    image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    badges: ["Vegetarian", "High Protein"]
  }
];

const brewingProcess = [
  {
    step: 1,
    title: "Sourcing",
    description: "We partner directly with ethical farmers who share our commitment to quality and sustainability.",
    icon: "🌿"
  },
  {
    step: 2,
    title: "Roasting",
    description: "Our master roasters carefully craft each batch to bring out the unique characteristics of every bean.",
    icon: "🏆"
  },
  {
    step: 3,
    title: "Brewing",
    description: "Our skilled baristas use precise techniques to ensure the perfect cup every time.",
    icon: "☕"
  },
  {
    step: 4,
    title: "Serving",
    description: "We serve each cup with passion and attention to detail, creating memorable experiences.",
    icon: "❤️"
  }
];

export default function CoffeeBrunchPage() {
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
          padding: '0 1rem'
        }}>
          <div style={{
            display: 'grid',
            lgGridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <div>
              <h1 style={{
                fontFamily: "'Lora', serif",
                fontSize: 'clamp(2rem, 8vw, 4rem)',
                fontWeight: 700,
                marginBottom: '1.5rem',
                color: '#FAF5F0',
                textShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
              }}>
                Coffee & Brunch
              </h1>
              <p style={{
                fontSize: 'clamp(1rem, 3vw, 1.5rem)',
                marginBottom: '1.5rem',
                color: '#FAF5F0',
                lineHeight: 1.6,
                opacity: 0.9
              }}>
                At Soul Brew, we believe that great coffee and delicious brunch are more than just meals – 
                they're experiences that bring people together and nourish the soul.
              </p>
              <p style={{
                fontSize: 'clamp(0.875rem, 2vw, 1.125rem)',
                marginBottom: '2rem',
                color: '#FAF5F0',
                lineHeight: 1.6,
                opacity: 0.8
              }}>
                From our carefully sourced, artisanal coffee beans to our farm-to-table brunch ingredients, 
                every item on our menu is crafted with love, attention to detail, and a commitment to quality.
              </p>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                smFlexDirection: 'row',
                gap: '1rem'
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
                  ☕ View Coffee Menu
                </Link>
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
                  🥪 View Brunch Menu
                </Link>
              </div>
            </div>
            <div style={{
              position: 'relative'
            }}>
              <div style={{
                aspectRatio: '1 / 1',
                background: 'linear-gradient(to bottom right, rgba(225, 178, 75, 0.2), rgba(74, 44, 42, 0.2))',
                borderRadius: '1rem',
                overflow: 'hidden',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
              }}>
                <div style={{
                  width: '100%',
                  height: '100%',
                  backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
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
              Our Coffee Journey
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              From bean to cup, we're passionate about every step of the coffee-making process
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            mdGridTemplateColumns: 'repeat(2, 1fr)',
            lgGridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem'
          }}>
            {brewingProcess.map((process) => (
              <div key={process.step} style={{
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
                  width: '4rem',
                  height: '4rem',
                  backgroundColor: 'rgba(225, 178, 75, 0.2)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                  fontSize: '2rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1) rotate(5deg)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                }}>
                  {process.icon}
                </div>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  color: '#E1B24B',
                  marginBottom: '0.5rem'
                }}>
                  {process.step}
                </div>
                <h3 style={{
                  fontFamily: "'Lora', serif",
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: '#4A2C2A',
                  marginBottom: '0.5rem'
                }}>
                  {process.title}
                </h3>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#4A4A4A',
                  lineHeight: 1.625,
                  fontWeight: 500
                }}>
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coffee Highlights */}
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
              Signature Coffee Selections
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              Discover our carefully curated coffee menu featuring single origins, house blends, and specialty brews
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            mdGridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
            maxWidth: '80rem',
            margin: '0 auto'
          }}>
            {coffeeHighlights.map((coffee) => (
              <div key={coffee.id} style={{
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
                  backgroundImage: `url('${coffee.image}')`,
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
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
                    {coffee.badge}
                  </div>
                </div>
                <div style={{
                  padding: '1.5rem'
                }}>
                  <h3 style={{
                    fontFamily: "'Lora', serif",
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#4A2C2A',
                    marginBottom: '0.5rem'
                  }}>
                    {coffee.name}
                  </h3>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#4A4A4A',
                    marginBottom: '1rem',
                    lineHeight: 1.625,
                    fontWeight: 500
                  }}>
                    {coffee.description}
                  </p>
                  <div style={{
                    backgroundColor: 'rgba(74, 44, 42, 0.1)',
                    borderRadius: '0.5rem',
                    padding: '0.75rem',
                    marginBottom: '1rem'
                  }}>
                    <p style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: '#4A2C2A',
                      marginBottom: '0.25rem'
                    }}>
                      Tasting Notes:
                    </p>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#4A4A4A'
                    }}>
                      {coffee.notes}
                    </p>
                  </div>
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
                      ${coffee.price}
                    </span>
                    <Link 
                      href="/order-food"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.5rem 1rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        backgroundColor: '#E1B24B',
                        color: '#4A2C2A',
                        border: 'none',
                        borderRadius: '0.375rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)';
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = '#E1B24B';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      Order
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brunch Highlights */}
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
              Brunch Favorites
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              Our brunch menu features creative dishes made with locally-sourced, seasonal ingredients
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            mdGridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
            maxWidth: '80rem',
            margin: '0 auto'
          }}>
            {brunchHighlights.map((brunch) => (
              <div key={brunch.id} style={{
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
                  backgroundImage: `url('${brunch.image}')`,
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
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
                    {brunch.badge}
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    {brunch.vegetarian && (
                      <div style={{
                        backgroundColor: '#10B981',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}>
                        🌿 Veg
                      </div>
                    )}
                    {brunch.glutenFree && (
                      <div style={{
                        backgroundColor: '#3B82F6',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}>
                        GF
                      </div>
                    )}
                  </div>
                </div>
                <div style={{
                  padding: '1.5rem'
                }}>
                  <h3 style={{
                    fontFamily: "'Lora', serif",
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#4A2C2A',
                    marginBottom: '0.5rem'
                  }}>
                    {brunch.name}
                  </h3>
                  <p style={{
                    fontSize: '0.875rem',
                    color: '#4A4A4A',
                    marginBottom: '1rem',
                    lineHeight: 1.625,
                    fontWeight: 500
                  }}>
                    {brunch.description}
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
                      ${brunch.price}
                    </span>
                    <Link 
                      href="/order-food"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.5rem 1rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        backgroundColor: '#E1B24B',
                        color: '#4A2C2A',
                        border: 'none',
                        borderRadius: '0.375rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)';
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = '#E1B24B';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      Order
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Healthy Options */}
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
              Healthy Options
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              Nourish your body with our selection of healthy, nutritious options
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            mdGridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            maxWidth: '64rem',
            margin: '0 auto'
          }}>
            {healthyOptions.map((option) => (
              <div key={option.id} style={{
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
                  backgroundImage: `url('${option.image}')`,
                  transition: 'transform 0.3s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                  onMouseOut={(e) => e.currentTarget.style.opacity = '0'}>
                    <Link 
                      href="/order-food"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.5rem 1rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        backgroundColor: '#E1B24B',
                        color: '#4A2C2A',
                        border: 'none',
                        borderRadius: '0.375rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}
                    >
                      View Details
                    </Link>
                  </div>
                </div>
                <div style={{
                  padding: '1rem'
                }}>
                  <h3 style={{
                    fontWeight: 600,
                    fontSize: '1.125rem',
                    color: '#4A2C2A',
                    marginBottom: '0.5rem'
                  }}>
                    {option.name}
                  </h3>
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
                    {option.description}
                  </p>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.25rem',
                    marginBottom: '0.75rem'
                  }}>
                    {option.badges.map((badge) => (
                      <div 
                        key={badge} 
                        style={{
                          display: 'inline-block',
                          padding: '0.25rem 0.75rem',
                          border: '1px solid #10B981',
                          color: '#10B981',
                          borderRadius: '0.375rem',
                          fontSize: '0.75rem',
                          fontWeight: 600
                        }}
                      >
                        {badge}
                      </div>
                    ))}
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}>
                    <span style={{
                      fontSize: '1.125rem',
                      fontWeight: 700,
                      color: '#4A2C2A'
                    }}>
                      ${option.price}
                    </span>
                    <Link 
                      href="/order-food"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '0.5rem 1rem',
                        fontSize: '0.875rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        backgroundColor: 'transparent',
                        color: '#4A2C2A',
                        border: '1px solid #4A2C2A',
                        borderRadius: '0.375rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = '#4A2C2A';
                        e.currentTarget.style.color = '#FAF5F0';
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#4A2C2A';
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    >
                      Add
                    </Link>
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
            Experience Soul Brew Today
          </h2>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            maxWidth: '42rem',
            margin: '0 auto',
            opacity: 0.9
          }}>
            Join us for a memorable coffee and brunch experience that will delight your senses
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
              🕐 Make a Reservation
            </Link>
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
              📈 Order Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}