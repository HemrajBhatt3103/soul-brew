"use client";

import { useState } from "react";
import Link from "next/link";

const contactInfo = [
  {
    icon: "📍",
    title: "Visit Us",
    details: [
      "123 Main Street, Downtown, NY 10001",
      "456 Creative Avenue, Arts District, NY 10002",
      "789 River Road, Riverside, NY 10003",
      "321 Campus Drive, University Area, NY 10004"
    ]
  },
  {
    icon: "📞",
    title: "Call Us",
    details: [
      "General: (555) 123-4567",
      "Catering: (555) 234-5678",
      "Events: (555) 345-6789"
    ]
  },
  {
    icon: "✉️",
    title: "Email Us",
    details: [
      "hello@soulbrewcoffee.com",
      "catering@soulbrewcoffee.com",
      "events@soulbrewcoffee.com"
    ]
  },
  {
    icon: "🕐",
    title: "Hours",
    details: [
      "Monday - Friday: 6:00 AM - 8:00 PM",
      "Saturday - Sunday: 7:00 AM - 9:00 PM"
    ]
  }
];

const cateringServices = [
  {
    title: "Corporate Events",
    description: "Professional coffee service for meetings, conferences, and office events",
    icon: "👥",
    minSize: "10 people",
    features: ["Coffee Bar", "Pastry Selection", "Professional Staff"]
  },
  {
    title: "Private Parties",
    description: "Custom catering for birthdays, anniversaries, and special celebrations",
    icon: "📅",
    minSize: "15 people",
    features: ["Full Menu", "Decorated Space", "Event Coordinator"]
  },
  {
    title: "Wedding Receptions",
    description: "Elegant coffee and brunch service for wedding celebrations",
    icon: "⭐",
    minSize: "25 people",
    features: ["Premium Service", "Custom Menu", "Dedicated Staff"]
  }
];

const faqs = [
  {
    question: "How far in advance should I book catering?",
    answer: "We recommend booking at least 2 weeks in advance for small events and 4-6 weeks for larger events to ensure availability."
  },
  {
    question: "Do you accommodate dietary restrictions?",
    answer: "Yes! We offer vegetarian, vegan, gluten-free, and other dietary options. Please let us know about any restrictions when booking."
  },
  {
    question: "What areas do you service for delivery?",
    answer: "We currently deliver within a 15-mile radius of our locations. Additional fees may apply for longer distances."
  },
  {
    question: "Can I customize the menu for my event?",
    answer: "Absolutely! We work with you to create a custom menu that fits your event theme, budget, and dietary needs."
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    inquiryType: "general"
  });
  
  const [cateringForm, setCateringForm] = useState({
    eventType: "",
    eventDate: "",
    guestCount: "",
    location: "",
    budget: "",
    specialRequests: ""
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState("general");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCateringInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCateringForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleCateringSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the catering form data to your backend
    console.log("Catering form submitted:", cateringForm);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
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
            Contact Us
          </h1>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            color: '#FAF5F0',
            maxWidth: '42rem',
            margin: '0 auto',
            opacity: 0.9
          }}>
            We'd love to hear from you! Whether you have a question, feedback, or want to plan an event, 
            we're here to help.
          </p>
        </div>
      </section>

      {/* Contact Information */}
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
            display: 'grid',
            mdGridTemplateColumns: 'repeat(2, 1fr)',
            lgGridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem'
          }}>
            {contactInfo.map((info, index) => (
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
                  marginBottom: '1rem',
                  color: '#E1B24B'
                }}>
                  {info.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Lora', serif",
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  color: '#4A2C2A',
                  marginBottom: '1rem'
                }}>
                  {info.title}
                </h3>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem'
                }}>
                  {info.details.map((detail, idx) => (
                    <p key={idx} style={{
                      fontSize: '0.875rem',
                      color: '#4A4A4A',
                      fontWeight: 500
                    }}>
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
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
            maxWidth: '64rem',
            margin: '0 auto'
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
                Get in Touch
              </h2>
              <p style={{
                fontSize: '1.125rem',
                color: '#4A4A4A',
                fontWeight: 500
              }}>
                Send us a message and we'll get back to you as soon as possible
              </p>
            </div>

            {/* Tab Navigation */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginBottom: '2rem'
            }}>
              <div style={{
                backgroundColor: 'white',
                borderRadius: '0.5rem',
                padding: '0.25rem',
                border: '1px solid rgba(74, 44, 42, 0.2)'
              }}>
                <button
                  onClick={() => setActiveTab("general")}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: activeTab === "general" ? '#E1B24B' : 'transparent',
                    color: activeTab === "general" ? '#4A2C2A' : '#4A2C2A',
                    border: 'none',
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem',
                    fontWeight: 600
                  }}
                  onMouseOver={(e) => {
                    if (activeTab !== "general") {
                      e.currentTarget.style.backgroundColor = 'rgba(74, 44, 42, 0.1)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (activeTab !== "general") {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  General Inquiry
                </button>
                <button
                  onClick={() => setActiveTab("catering")}
                  style={{
                    padding: '0.75rem 1.5rem',
                    backgroundColor: activeTab === "catering" ? '#E1B24B' : 'transparent',
                    color: activeTab === "catering" ? '#4A2C2A' : '#4A2C2A',
                    border: 'none',
                    borderRadius: '0.375rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontSize: '1rem',
                    fontWeight: 600
                  }}
                  onMouseOver={(e) => {
                    if (activeTab !== "catering") {
                      e.currentTarget.style.backgroundColor = 'rgba(74, 44, 42, 0.1)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (activeTab !== "catering") {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  Catering Inquiry
                </button>
              </div>
            </div>

            {/* Success Message */}
            {isSubmitted && (
              <div style={{
                marginBottom: '1.5rem',
                border: '1px solid #10B981',
                backgroundColor: '#F0FDF4',
                borderRadius: '0.5rem',
                padding: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <div style={{
                  color: '#10B981',
                  fontSize: '1.25rem'
                }}>
                  ✅
                </div>
                <p style={{
                  color: '#065F46',
                  fontWeight: 600
                }}>
                  Thank you! Your message has been sent successfully. We'll get back to you soon.
                </p>
              </div>
            )}

            {/* General Contact Form */}
            {activeTab === "general" && (
              <div style={{
                padding: '2rem',
                border: '1px solid rgba(74, 44, 42, 0.2)',
                borderRadius: '0.5rem',
                backgroundColor: 'white',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <form onSubmit={handleSubmit} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem'
                }}>
                  <div style={{
                    display: 'grid',
                    mdGridTemplateColumns: '1fr 1fr',
                    gap: '1.5rem'
                  }}>
                    <div>
                      <label htmlFor="name" style={{
                        display: 'block',
                        color: '#4A2C2A',
                        fontWeight: 600,
                        marginBottom: '0.25rem'
                      }}>
                        Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          backgroundColor: 'white',
                          border: '1px solid rgba(74, 44, 42, 0.2)',
                          borderRadius: '0.375rem',
                          fontSize: '1rem',
                          color: '#333333',
                          outline: 'none',
                          marginTop: '0.25rem'
                        }}
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" style={{
                        display: 'block',
                        color: '#4A2C2A',
                        fontWeight: 600,
                        marginBottom: '0.25rem'
                      }}>
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          backgroundColor: 'white',
                          border: '1px solid rgba(74, 44, 42, 0.2)',
                          borderRadius: '0.375rem',
                          fontSize: '1rem',
                          color: '#333333',
                          outline: 'none',
                          marginTop: '0.25rem'
                        }}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    mdGridTemplateColumns: '1fr 1fr',
                    gap: '1.5rem'
                  }}>
                    <div>
                      <label htmlFor="phone" style={{
                        display: 'block',
                        color: '#4A2C2A',
                        fontWeight: 600,
                        marginBottom: '0.25rem'
                      }}>
                        Phone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          backgroundColor: 'white',
                          border: '1px solid rgba(74, 44, 42, 0.2)',
                          borderRadius: '0.375rem',
                          fontSize: '1rem',
                          color: '#333333',
                          outline: 'none',
                          marginTop: '0.25rem'
                        }}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" style={{
                        display: 'block',
                        color: '#4A2C2A',
                        fontWeight: 600,
                        marginBottom: '0.25rem'
                      }}>
                        Subject *
                      </label>
                      <select 
                        value={formData.subject} 
                        onChange={(e) => setFormData(prev => ({...prev, subject: e.target.value}))}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          backgroundColor: 'white',
                          border: '1px solid rgba(74, 44, 42, 0.2)',
                          borderRadius: '0.375rem',
                          fontSize: '1rem',
                          color: '#333333',
                          outline: 'none',
                          cursor: 'pointer',
                          marginTop: '0.25rem'
                        }}
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="feedback">Feedback</option>
                        <option value="partnership">Partnership</option>
                        <option value="careers">Careers</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" style={{
                      display: 'block',
                      color: '#4A2C2A',
                      fontWeight: 600,
                      marginBottom: '0.25rem'
                    }}>
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: 'white',
                        border: '1px solid rgba(74, 44, 42, 0.2)',
                        borderRadius: '0.375rem',
                        fontSize: '1rem',
                        color: '#333333',
                        outline: 'none',
                        resize: 'vertical',
                        marginTop: '0.25rem',
                        fontFamily: 'Inter, system-ui, sans-serif'
                      }}
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    style={{
                      width: '100%',
                      padding: '1rem',
                      fontSize: '1.125rem',
                      fontWeight: 600,
                      backgroundColor: '#E1B24B',
                      color: '#4A2C2A',
                      border: 'none',
                      borderRadius: '0.5rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}
                  >
                    📤 Send Message
                  </button>
                </form>
              </div>
            )}

            {/* Catering Form */}
            {activeTab === "catering" && (
              <div style={{
                padding: '2rem',
                border: '1px solid rgba(74, 44, 42, 0.2)',
                borderRadius: '0.5rem',
                backgroundColor: 'white',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}>
                <form onSubmit={handleCateringSubmit} style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.5rem'
                }}>
                  <div style={{
                    display: 'grid',
                    mdGridTemplateColumns: '1fr 1fr',
                    gap: '1.5rem'
                  }}>
                    <div>
                      <label htmlFor="eventType" style={{
                        display: 'block',
                        color: '#4A2C2A',
                        fontWeight: 600,
                        marginBottom: '0.25rem'
                      }}>
                        Event Type *
                      </label>
                      <select 
                        value={cateringForm.eventType} 
                        onChange={(e) => setCateringForm(prev => ({...prev, eventType: e.target.value}))}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          backgroundColor: 'white',
                          border: '1px solid rgba(74, 44, 42, 0.2)',
                          borderRadius: '0.375rem',
                          fontSize: '1rem',
                          color: '#333333',
                          outline: 'none',
                          cursor: 'pointer',
                          marginTop: '0.25rem'
                        }}
                      >
                        <option value="">Select event type</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="private">Private Party</option>
                        <option value="wedding">Wedding</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="eventDate" style={{
                        display: 'block',
                        color: '#4A2C2A',
                        fontWeight: 600,
                        marginBottom: '0.25rem'
                      }}>
                        Event Date *
                      </label>
                      <input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        required
                        value={cateringForm.eventDate}
                        onChange={handleCateringInputChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          backgroundColor: 'white',
                          border: '1px solid rgba(74, 44, 42, 0.2)',
                          borderRadius: '0.375rem',
                          fontSize: '1rem',
                          color: '#333333',
                          outline: 'none',
                          marginTop: '0.25rem'
                        }}
                      />
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    mdGridTemplateColumns: '1fr 1fr',
                    gap: '1.5rem'
                  }}>
                    <div>
                      <label htmlFor="guestCount" style={{
                        display: 'block',
                        color: '#4A2C2A',
                        fontWeight: 600,
                        marginBottom: '0.25rem'
                      }}>
                        Number of Guests *
                      </label>
                      <input
                        id="guestCount"
                        name="guestCount"
                        type="number"
                        required
                        min="1"
                        value={cateringForm.guestCount}
                        onChange={handleCateringInputChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          backgroundColor: 'white',
                          border: '1px solid rgba(74, 44, 42, 0.2)',
                          borderRadius: '0.375rem',
                          fontSize: '1rem',
                          color: '#333333',
                          outline: 'none',
                          marginTop: '0.25rem'
                        }}
                        placeholder="50"
                      />
                    </div>
                    <div>
                      <label htmlFor="location" style={{
                        display: 'block',
                        color: '#4A2C2A',
                        fontWeight: 600,
                        marginBottom: '0.25rem'
                      }}>
                        Event Location *
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        required
                        value={cateringForm.location}
                        onChange={handleCateringInputChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          backgroundColor: 'white',
                          border: '1px solid rgba(74, 44, 42, 0.2)',
                          borderRadius: '0.375rem',
                          fontSize: '1rem',
                          color: '#333333',
                          outline: 'none',
                          marginTop: '0.25rem'
                        }}
                        placeholder="Event venue or address"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="budget" style={{
                      display: 'block',
                      color: '#4A2C2A',
                      fontWeight: 600,
                      marginBottom: '0.25rem'
                    }}>
                      Budget Range
                    </label>
                    <select 
                      value={cateringForm.budget} 
                      onChange={(e) => setCateringForm(prev => ({...prev, budget: e.target.value}))}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: 'white',
                        border: '1px solid rgba(74, 44, 42, 0.2)',
                        borderRadius: '0.375rem',
                        fontSize: '1rem',
                        color: '#333333',
                        outline: 'none',
                        cursor: 'pointer',
                        marginTop: '0.25rem'
                      }}
                    >
                      <option value="">Select budget range</option>
                      <option value="under-500">Under $500</option>
                      <option value="500-1000">$500 - $1,000</option>
                      <option value="1000-2500">$1,000 - $2,500</option>
                      <option value="2500-5000">$2,500 - $5,000</option>
                      <option value="over-5000">Over $5,000</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="specialRequests" style={{
                      display: 'block',
                      color: '#4A2C2A',
                      fontWeight: 600,
                      marginBottom: '0.25rem'
                    }}>
                      Special Requests or Dietary Restrictions
                    </label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      rows={4}
                      value={cateringForm.specialRequests}
                      onChange={handleCateringInputChange}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        backgroundColor: 'white',
                        border: '1px solid rgba(74, 44, 42, 0.2)',
                        borderRadius: '0.375rem',
                        fontSize: '1rem',
                        color: '#333333',
                        outline: 'none',
                        resize: 'vertical',
                        marginTop: '0.25rem',
                        fontFamily: 'Inter, system-ui, sans-serif'
                      }}
                      placeholder="Please let us know about any dietary restrictions, special requests, or additional details..."
                    />
                  </div>

                  <button 
                    type="submit" 
                    style={{
                      width: '100%',
                      padding: '1rem',
                      fontSize: '1.125rem',
                      fontWeight: 600,
                      backgroundColor: '#E1B24B',
                      color: '#4A2C2A',
                      border: 'none',
                      borderRadius: '0.5rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(225, 178, 75, 0.9)'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#E1B24B'}
                  >
                    🍽️ Request Catering Quote
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Catering Services */}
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
              Catering Services
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#4A4A4A',
              maxWidth: '42rem',
              margin: '0 auto',
              fontWeight: 500
            }}>
              Let us bring the Soul Brew experience to your next event
            </p>
          </div>

          <div style={{
            display: 'grid',
            mdGridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
            maxWidth: '80rem',
            margin: '0 auto'
          }}>
            {cateringServices.map((service, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '1.5rem',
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
                  fontSize: '3rem',
                  marginBottom: '1rem',
                  color: '#E1B24B'
                }}>
                  {service.icon}
                </div>
                <h3 style={{
                  fontFamily: "'Lora', serif",
                  fontSize: '1.25rem',
                  fontWeight: 600,
                  color: '#4A2C2A',
                  marginBottom: '0.5rem'
                }}>
                  {service.title}
                </h3>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#4A4A4A',
                  marginBottom: '1rem',
                  fontWeight: 500
                }}>
                  {service.description}
                </p>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem'
                }}>
                  <div style={{
                    display: 'inline-block',
                    padding: '0.25rem 0.75rem',
                    border: '1px solid #4A2C2A',
                    color: '#4A2C2A',
                    borderRadius: '0.375rem',
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}>
                    Minimum: {service.minSize}
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.25rem'
                  }}>
                    {service.features.map((feature, idx) => (
                      <p key={idx} style={{
                        fontSize: '0.75rem',
                        color: '#4A4A4A'
                      }}>
                        ✓ {feature}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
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
            maxWidth: '48rem',
            margin: '0 auto'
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
                Frequently Asked Questions
              </h2>
              <p style={{
                fontSize: '1.125rem',
                color: '#4A4A4A',
                fontWeight: 500
              }}>
                Quick answers to common questions about our services
              </p>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}>
              {faqs.map((faq, index) => (
                <div key={index} style={{
                  padding: '1.5rem',
                  border: '1px solid rgba(74, 44, 42, 0.2)',
                  borderRadius: '0.5rem',
                  backgroundColor: 'white',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    <h3 style={{
                      fontWeight: 600,
                      fontSize: '1.125rem',
                      color: '#4A2C2A'
                    }}>
                      {faq.question}
                    </h3>
                    <p style={{
                      color: '#4A4A4A',
                      lineHeight: 1.625,
                      fontWeight: 500
                    }}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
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
            Ready to Plan Your Event?
          </h2>
          <p style={{
            fontSize: 'clamp(1rem, 3vw, 1.5rem)',
            marginBottom: '2rem',
            maxWidth: '42rem',
            margin: '0 auto',
            opacity: 0.9
          }}>
            Our catering team is ready to help you create an unforgettable experience
          </p>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <a 
              href="tel:555-234-5678"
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
              📞 Call Catering Team
            </a>
            <a 
              href="mailto:catering@soulbrewcoffee.com"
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
              ✉️ Email Catering
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}