"use client";

import Link from "next/link";

const menuItems = {
  coffee: [
    {
      id: 1,
      name: "Espresso",
      description: "Rich, bold shot of our signature blend",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      popular: true,
      category: "Hot Coffee"
    },
    {
      id: 2,
      name: "Cappuccino",
      description: "Espresso with steamed milk and foam",
      price: 4.50,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      popular: true,
      category: "Hot Coffee"
    },
    {
      id: 3,
      name: "Cold Brew",
      description: "Smooth, refreshing cold-brewed coffee",
      price: 4.00,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Cold Coffee"
    },
    {
      id: 4,
      name: "Latte",
      description: "Espresso with steamed milk and light foam",
      price: 5.00,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Hot Coffee"
    },
    {
      id: 5,
      name: "Iced Coffee",
      description: "Freshly brewed coffee served over ice",
      price: 3.75,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Cold Coffee"
    },
    {
      id: 6,
      name: "Mocha",
      description: "Espresso with chocolate and steamed milk",
      price: 5.50,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Hot Coffee"
    }
  ],
  brunch: [
    {
      id: 7,
      name: "Avocado Toast",
      description: "Multigrain bread with smashed avocado, cherry tomatoes, and feta",
      price: 12.00,
      image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      popular: true,
      vegetarian: true,
      category: "Main"
    },
    {
      id: 8,
      name: "Eggs Benedict",
      description: "Poached eggs on English muffin with hollandaise sauce",
      price: 14.00,
      image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Main"
    },
    {
      id: 9,
      name: "Pancakes",
      description: "Fluffy buttermilk pancakes with maple syrup and butter",
      price: 10.00,
      image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Main"
    },
    {
      id: 10,
      name: "Breakfast Burrito",
      description: "Scrambled eggs, cheese, and vegetables in flour tortilla",
      price: 11.00,
      image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Main"
    },
    {
      id: 11,
      name: "Greek Yogurt Parfait",
      description: "Greek yogurt with granola, fresh berries, and honey",
      price: 8.00,
      image: "https://images.unsplash.com/photo-1588137378633-dea1336ce24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      vegetarian: true,
      category: "Light"
    }
  ],
  pastries: [
    {
      id: 12,
      name: "Croissant",
      description: "Buttery, flaky French croissant",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      popular: true,
      category: "Baked Fresh"
    },
    {
      id: 13,
      name: "Blueberry Muffin",
      description: "Fresh blueberry muffin with streusel topping",
      price: 3.75,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Baked Fresh"
    },
    {
      id: 14,
      name: "Cinnamon Roll",
      description: "Warm cinnamon roll with cream cheese frosting",
      price: 4.50,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Baked Fresh"
    },
    {
      id: 15,
      name: "Chocolate Chip Cookie",
      description: "Fresh-baked chocolate chip cookie",
      price: 2.50,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      category: "Baked Fresh"
    }
  ],
  seasonal: [
    {
      id: 16,
      name: "Pumpkin Spice Latte",
      description: "Espresso with pumpkin spice and steamed milk",
      price: 5.75,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      seasonal: true,
      category: "Limited Time"
    },
    {
      id: 17,
      name: "Peppermint Mocha",
      description: "Espresso with chocolate and peppermint",
      price: 5.75,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      seasonal: true,
      category: "Limited Time"
    },
    {
      id: 18,
      name: "Gingerbread Latte",
      description: "Espresso with gingerbread spices and steamed milk",
      price: 5.75,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
      seasonal: true,
      category: "Limited Time"
    }
  ]
};

const deliveryPartners = [
  { name: "DoorDash", icon: "🚚", color: "#FF6B35" },
  { name: "Uber Eats", icon: "🚚", color: "#06C167" },
  { name: "Grubhub", icon: "🚚", color: "#F63440" }
];

export default function OrderFoodPage() {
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
            Order Food
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            color: '#FAF5F0',
            maxWidth: '42rem',
            margin: '0 auto 2rem',
            opacity: 0.9
          }}>
            Enjoy our delicious coffee and brunch from the comfort of your home
          </p>
          
          {/* Order Type Selection */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <button style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem 2rem',
              fontSize: '1.125rem',
              fontWeight: 600,
              backgroundColor: '#E1B24B',
              color: '#4A2C2A',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}>
              🛒 Order Pickup
            </button>
            <button style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '1rem 2rem',
              fontSize: '1.125rem',
              fontWeight: 600,
              backgroundColor: 'transparent',
              color: '#FAF5F0',
              border: '2px solid #FAF5F0',
              borderRadius: '0.5rem',
              cursor: 'pointer',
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
            }}>
              🚚 Order Delivery
            </button>
          </div>
        </div>
      </section>

      {/* Delivery Partners */}
      <section style={{
        padding: '3rem 0',
        backgroundColor: 'white'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '2rem'
          }}>
            <h2 style={{
              fontFamily: "'Lora', serif",
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 700,
              color: '#4A2C2A',
              marginBottom: '1rem'
            }}>
              Order Through Our Partners
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              fontWeight: 500
            }}>
              Get your Soul Brew favorites delivered fast through these platforms
            </p>
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            {deliveryPartners.map((partner) => (
              <button
                key={partner.name}
                style={{
                  width: '5rem',
                  height: '5rem',
                  borderRadius: '50%',
                  border: '2px solid #4A2C2A',
                  backgroundColor: 'transparent',
                  color: '#4A2C2A',
                  fontSize: '2rem',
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
                }}
              >
                {partner.icon}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Section */}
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
              Our Menu
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              fontWeight: 500
            }}>
              Everything is made fresh to order with locally-sourced ingredients
            </p>
          </div>

          {/* Menu Tabs */}
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto'
          }}>
            {/* Tab Navigation */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              backgroundColor: 'white',
              border: '1px solid rgba(74, 44, 42, 0.2)',
              borderRadius: '0.5rem',
              overflow: 'hidden'
            }}>
              {[
                { id: 'coffee', label: '☕ Coffee', icon: '☕' },
                { id: 'brunch', label: '🥪 Brunch', icon: '🥪' },
                { id: 'pastries', label: '🧁 Pastries', icon: '🧁' },
                { id: 'seasonal', label: '👨‍🍳 Seasonal', icon: '👨‍🍳' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  style={{
                    padding: '1rem',
                    backgroundColor: 'white',
                    color: '#4A2C2A',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#E1B24B';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'white';
                  }}
                >
                  {tab.icon} {tab.label.split(' ')[1]}
                </button>
              ))}
            </div>

            {/* Coffee Menu */}
            <div style={{ marginTop: '2rem' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
              }}>
                {menuItems.coffee.map((item) => (
                  <div key={item.id} style={{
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
                      aspectRatio: '1 / 1',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      position: 'relative',
                      backgroundImage: `url('${item.image}')`
                    }}>
                      {item.popular && (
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
                          ⭐ Popular
                        </div>
                      )}
                    </div>
                    <div style={{
                      padding: '1.5rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '0.5rem'
                      }}>
                        <h3 style={{
                          fontWeight: 600,
                          fontSize: '1.125rem',
                          color: '#4A2C2A'
                        }}>
                          {item.name}
                        </h3>
                        <span style={{
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#4A2C2A'
                        }}>
                          ${item.price}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#4A4A4A',
                        marginBottom: '1rem',
                        fontWeight: 500
                      }}>
                        {item.description}
                      </p>
                      <div style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        border: '1px solid #4A2C2A',
                        color: '#4A2C2A',
                        borderRadius: '0.375rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        marginBottom: '1rem'
                      }}>
                        {item.category}
                      </div>
                      <button style={{
                        width: '100%',
                        padding: '0.75rem',
                        fontSize: '1rem',
                        fontWeight: 600,
                        backgroundColor: '#E1B24B',
                        color: '#4A2C2A',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}>
                        Add to Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Brunch Menu */}
            <div style={{ marginTop: '2rem' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
              }}>
                {menuItems.brunch.map((item) => (
                  <div key={item.id} style={{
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
                      aspectRatio: '1 / 1',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      position: 'relative',
                      backgroundImage: `url('${item.image}')`
                    }}>
                      {item.popular && (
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
                          ⭐ Popular
                        </div>
                      )}
                      {item.vegetarian && (
                        <div style={{
                          position: 'absolute',
                          top: '1rem',
                          right: '1rem',
                          backgroundColor: '#10B981',
                          color: 'white',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}>
                          🌿 Vegetarian
                        </div>
                      )}
                    </div>
                    <div style={{
                      padding: '1.5rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '0.5rem'
                      }}>
                        <h3 style={{
                          fontWeight: 600,
                          fontSize: '1.125rem',
                          color: '#4A2C2A'
                        }}>
                          {item.name}
                        </h3>
                        <span style={{
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#4A2C2A'
                        }}>
                          ${item.price}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#4A4A4A',
                        marginBottom: '1rem',
                        fontWeight: 500
                      }}>
                        {item.description}
                      </p>
                      <div style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        border: '1px solid #4A2C2A',
                        color: '#4A2C2A',
                        borderRadius: '0.375rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        marginBottom: '1rem'
                      }}>
                        {item.category}
                      </div>
                      <button style={{
                        width: '100%',
                        padding: '0.75rem',
                        fontSize: '1rem',
                        fontWeight: 600,
                        backgroundColor: '#E1B24B',
                        color: '#4A2C2A',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}>
                        Add to Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pastries Menu */}
            <div style={{ marginTop: '2rem' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem'
              }}>
                {menuItems.pastries.map((item) => (
                  <div key={item.id} style={{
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
                      aspectRatio: '1 / 1',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      position: 'relative',
                      backgroundImage: `url('${item.image}')`
                    }}>
                      {item.popular && (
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
                          ⭐ Popular
                        </div>
                      )}
                    </div>
                    <div style={{
                      padding: '1.5rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '0.5rem'
                      }}>
                        <h3 style={{
                          fontWeight: 600,
                          fontSize: '1.125rem',
                          color: '#4A2C2A'
                        }}>
                          {item.name}
                        </h3>
                        <span style={{
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#4A2C2A'
                        }}>
                          ${item.price}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#4A4A4A',
                        marginBottom: '1rem',
                        fontWeight: 500
                      }}>
                        {item.description}
                      </p>
                      <div style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        border: '1px solid #4A2C2A',
                        color: '#4A2C2A',
                        borderRadius: '0.375rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        marginBottom: '1rem'
                      }}>
                        {item.category}
                      </div>
                      <button style={{
                        width: '100%',
                        padding: '0.75rem',
                        fontSize: '1rem',
                        fontWeight: 600,
                        backgroundColor: '#E1B24B',
                        color: '#4A2C2A',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}>
                        Add to Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Seasonal Menu */}
            <div style={{ marginTop: '2rem' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '1.5rem'
              }}>
                {menuItems.seasonal.map((item) => (
                  <div key={item.id} style={{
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
                      aspectRatio: '1 / 1',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      position: 'relative',
                      backgroundImage: `url('${item.image}')`
                    }}>
                      {item.seasonal && (
                        <div style={{
                          position: 'absolute',
                          top: '1rem',
                          left: '1rem',
                          backgroundColor: '#EF4444',
                          color: 'white',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                        }}>
                          🕐 Limited Time
                        </div>
                      )}
                    </div>
                    <div style={{
                      padding: '1.5rem'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '0.5rem'
                      }}>
                        <h3 style={{
                          fontWeight: 600,
                          fontSize: '1.125rem',
                          color: '#4A2C2A'
                        }}>
                          {item.name}
                        </h3>
                        <span style={{
                          fontSize: '1.25rem',
                          fontWeight: 700,
                          color: '#4A2C2A'
                        }}>
                          ${item.price}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#4A4A4A',
                        marginBottom: '1rem',
                        fontWeight: 500
                      }}>
                        {item.description}
                      </p>
                      <div style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        border: '1px solid #4A2C2A',
                        color: '#4A2C2A',
                        borderRadius: '0.375rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        marginBottom: '1rem'
                      }}>
                        {item.category}
                      </div>
                      <button style={{
                        width: '100%',
                        padding: '0.75rem',
                        fontSize: '1rem',
                        fontWeight: 600,
                        backgroundColor: '#E1B24B',
                        color: '#4A2C2A',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}>
                        Add to Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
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
            marginBottom: '1rem'
          }}>
            Ready to Order?
          </h2>
          <p style={{
            fontSize: '1.125rem',
            marginBottom: '2rem',
            opacity: 0.9
          }}>
            Place your order now and enjoy our delicious food delivered to your doorstep
          </p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Link 
              href="/" 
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
              🏠 Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}