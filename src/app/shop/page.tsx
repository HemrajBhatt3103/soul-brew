"use client";

import { useState } from "react";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    description: "Single origin coffee with floral notes and bright acidity. Grown at high altitude in the birthplace of coffee.",
    price: 18.99,
    originalPrice: 22.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "coffee-beans",
    badge: "Best Seller",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    weight: "12oz",
    roast: "Light"
  },
  {
    id: 2,
    name: "Colombian Supremo",
    description: "Rich, full-bodied coffee with chocolate undertones. Perfect for espresso or drip brewing.",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "coffee-beans",
    rating: 4.7,
    reviews: 189,
    inStock: true,
    weight: "12oz",
    roast: "Medium"
  },
  {
    id: 3,
    name: "Soul Brew Signature Mug",
    description: "Ceramic mug with our signature logo. Dishwasher safe and microwave friendly.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "merch",
    badge: "New",
    rating: 4.9,
    reviews: 156,
    inStock: true,
    material: "Ceramic",
    capacity: "12oz"
  },
  {
    id: 4,
    name: "French Press",
    description: "Professional-grade French press for perfect coffee extraction. Includes measuring spoon.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "merch",
    rating: 4.6,
    reviews: 98,
    inStock: true,
    material: "Stainless Steel",
    capacity: "34oz"
  },
  {
    id: 5,
    name: "Gift Card - $25",
    description: "Perfect gift for coffee lovers. Redeemable at any Soul Brew location.",
    price: 25.00,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "gift-cards",
    badge: "Gift",
    rating: 5.0,
    reviews: 45,
    inStock: true,
    type: "Digital"
  },
  {
    id: 6,
    name: "Gift Card - $50",
    description: "Generous gift card for the ultimate Soul Brew experience.",
    price: 50.00,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "gift-cards",
    badge: "Gift",
    rating: 5.0,
    reviews: 67,
    inStock: true,
    type: "Digital"
  },
  {
    id: 7,
    name: "Espresso Blend",
    description: "Dark roast blend specifically crafted for espresso. Rich crema and bold flavor.",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "coffee-beans",
    rating: 4.8,
    reviews: 201,
    inStock: true,
    weight: "12oz",
    roast: "Dark"
  },
  {
    id: 8,
    name: "Travel Tumbler",
    description: "Insulated stainless steel tumbler that keeps your coffee hot for hours.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "merch",
    badge: "New",
    rating: 4.7,
    reviews: 143,
    inStock: true,
    material: "Stainless Steel",
    capacity: "16oz"
  },
  {
    id: 9,
    name: "Decaf Colombian",
    description: "Full-bodied decaf coffee without compromising on flavor. Swiss water processed.",
    price: 17.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    category: "coffee-beans",
    rating: 4.5,
    reviews: 87,
    inStock: true,
    weight: "12oz",
    roast: "Medium"
  }
];

const categories = [
  { id: "all", name: "All Products", icon: "📦" },
  { id: "coffee-beans", name: "Coffee Beans", icon: "☕" },
  { id: "merch", name: "Merchandise", icon: "🥤" },
  { id: "gift-cards", name: "Gift Cards", icon: "🎁" }
];

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest" }
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<{[key: number]: number}>({});

  const filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.id - a.id;
        default:
          return 0;
      }
    });

  const addToCart = (productId: number) => {
    setCart(prev => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1
    }));
  };

  const getCartCount = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0);
  };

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
        padding: '4rem 0',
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
            marginBottom: '1rem',
            color: '#FAF5F0',
            textShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}>
            Soul Brew Coffee Online Store
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            color: '#FAF5F0',
            maxWidth: '42rem',
            margin: '0 auto',
            opacity: 0.9
          }}>
            Take the Soul Brew experience home with our premium coffee beans, merchandise, and gift cards
          </p>
        </div>
      </section>

      {/* Shop Content */}
      <section style={{
        padding: '3rem 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem'
        }}>
          {/* Search and Filter Bar */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            lgFlexDirection: 'row',
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            {/* Search */}
            <div style={{
              position: 'relative',
              flex: 1
            }}>
              <span style={{
                position: 'absolute',
                left: '0.75rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#4A4A4A',
                fontSize: '1rem'
              }}>
                🔍
              </span>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                  backgroundColor: 'white',
                  border: '1px solid rgba(74, 44, 42, 0.2)',
                  borderRadius: '0.5rem',
                  fontSize: '1rem',
                  color: '#333333',
                  outline: 'none'
                }}
              />
            </div>
            
            {/* Sort */}
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                width: '100%',
                lgWidth: '12rem',
                padding: '0.75rem',
                backgroundColor: 'white',
                border: '1px solid rgba(74, 44, 42, 0.2)',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                color: '#333333',
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            {/* Cart Button */}
            <Link 
              href="/order-food"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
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
                whiteSpace: 'nowrap'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}
            >
              🛒 Cart ({getCartCount()})
            </Link>
          </div>

          {/* Category Filters */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '2rem'
          }}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                style={{
                  padding: '0.75rem 1.5rem',
                  backgroundColor: selectedCategory === category.id ? '#E1B24B' : 'white',
                  color: selectedCategory === category.id ? '#4A2C2A' : '#4A2C2A',
                  border: selectedCategory === category.id ? 'none' : '1px solid #4A2C2A',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  fontSize: '1rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
                onMouseOver={(e) => {
                  if (selectedCategory !== category.id) {
                    e.currentTarget.style.backgroundColor = '#4A2C2A';
                    e.currentTarget.style.color = '#FAF5F0';
                  }
                }}
                onMouseOut={(e) => {
                  if (selectedCategory !== category.id) {
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.color = '#4A2C2A';
                  }
                }}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}>
            {filteredProducts.map((product) => (
              <div key={product.id} style={{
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
                  {product.originalPrice && (
                    <div style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      backgroundColor: '#EF4444',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '9999px',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}>
                      Sale
                    </div>
                  )}
                  
                  {/* Quick Actions */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.4)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.opacity = '1'}
                  onMouseOut={(e) => e.currentTarget.style.opacity = '0'}>
                    <button style={{
                      padding: '0.5rem',
                      backgroundColor: '#E1B24B',
                      color: '#4A2C2A',
                      border: 'none',
                      borderRadius: '0.375rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                      👁️
                    </button>
                    <button style={{
                      padding: '0.5rem',
                      backgroundColor: 'transparent',
                      color: 'white',
                      border: '1px solid white',
                      borderRadius: '0.375rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = 'white';
                      e.currentTarget.style.color = '#4A2C2A';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'white';
                    }}>
                      ❤️
                    </button>
                  </div>
                </div>
                
                <div style={{
                  padding: '1rem'
                }}>
                  <div style={{
                    marginBottom: '0.5rem'
                  }}>
                    <h3 style={{
                      fontWeight: 600,
                      fontSize: '1.125rem',
                      color: '#4A2C2A',
                      marginBottom: '0.25rem',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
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
                  </div>
                  
                  {/* Rating */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.5rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center'
                    }}>
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: '1rem',
                            color: i < Math.floor(product.rating) ? '#E1B24B' : '#D1D5DB'
                          }}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                    <span style={{
                      fontSize: '0.875rem',
                      color: '#4A4A4A'
                    }}>
                      ({product.reviews})
                    </span>
                  </div>
                  
                  {/* Price */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem'
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <span style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: '#4A2C2A'
                      }}>
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span style={{
                          fontSize: '0.875rem',
                          color: '#4A4A4A',
                          textDecoration: 'line-through'
                        }}>
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    {cart[product.id] ? (
                      <div style={{
                        backgroundColor: '#10B981',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '9999px',
                        fontSize: '0.875rem',
                        fontWeight: 600
                      }}>
                        {cart[product.id]} in cart
                      </div>
                    ) : (
                      <div style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        border: '1px solid #10B981',
                        color: '#10B981',
                        borderRadius: '0.375rem',
                        fontSize: '0.75rem',
                        fontWeight: 600
                      }}>
                        In Stock
                      </div>
                    )}
                  </div>
                  
                  {/* Add to Cart Button */}
                  <button 
                    onClick={() => addToCart(product.id)}
                    style={{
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
                    onMouseOver={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)';
                      e.currentTarget.style.transform = 'scale(1.02)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.backgroundColor = '#E1B24B';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    🛒 Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredProducts.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '3rem 0'
            }}>
              <div style={{
                fontSize: '4rem',
                color: '#4A4A4A',
                marginBottom: '1rem'
              }}>
                📦
              </div>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                color: '#4A2C2A',
                marginBottom: '0.5rem'
              }}>
                No products found
              </h3>
              <p style={{
                color: '#4A4A4A',
                marginBottom: '1rem'
              }}>
                Try adjusting your search or filter criteria
              </p>
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                style={{
                  padding: '0.75rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  backgroundColor: 'transparent',
                  color: '#4A2C2A',
                  border: '1px solid #4A2C2A',
                  borderRadius: '0.5rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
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
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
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
              Why Shop With Us?
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              We're committed to providing the best coffee experience, from our beans to your cup
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            {[
              {
                icon: '🚚',
                title: "Free Shipping",
                description: "Free shipping on orders over $50"
              },
              {
                icon: '☕',
                title: "Fresh Guarantee",
                description: "Coffee roasted to order for maximum freshness"
              },
              {
                icon: '🎁',
                title: "Gift Wrapping",
                description: "Beautiful gift wrapping available for all orders"
              },
              {
                icon: '♻️',
                title: "Sustainable",
                description: "Eco-friendly packaging and sourcing practices"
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
                  fontSize: '3rem',
                  marginBottom: '1rem'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Lora', serif",
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: '#4A2C2A',
                  marginBottom: '0.5rem'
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
            Ready to Brew?
          </h2>
          <p style={{
            fontSize: '1.125rem',
            marginBottom: '2rem',
            opacity: 0.9
          }}>
            Join thousands of coffee lovers who have discovered the Soul Brew difference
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
              🛒 Start Shopping
            </Link>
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
              🏠 Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}