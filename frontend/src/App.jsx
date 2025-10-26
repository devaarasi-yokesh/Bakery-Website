import { useState } from 'react'
import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import About from './components/About';

function App() {

const [isHovered, setIsHovered] = useState(false);

  const products = [
  { id: 1, name: "Sourdough Bread", description: "Freshly baked, crispy crust.", price: "£3.50", image: "/sourdough-bread.jpg" },
  { id: 2, name: "Chocolate Croissant", description: "Flaky and buttery with dark chocolate.", price: "£2.75", image: "choc-croissant.jpg" },
  { id: 3, name: "Blueberry Muffin", description: "Sweet and soft with fresh blueberries.", price: "£2.00", image: "blue-muffin.jpg" },
];

  return (
    <>
       <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",  margin: "0",  padding: "0 " }}>
     

        {/* Navbar */}
        <Navbar />
        {/* Hero Section */}
        <section 
          style={{
            position: "relative",
            backgroundImage: `url('/hero_background.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            height: "60vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            color: "white",
            paddingLeft: "5%",
            textAlign: "left",
            fontFamily: "'Playfair Display', serif"
          }}
        >
          {/* Dark Overlay */}
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.4)"
          }}></div>

          {/* Content */}
          <div style={{ position: "relative", zIndex: 1, maxWidth: "500px" }}>
            <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>Sunrise Bakery</h1>
            <p style={{ fontSize: "1.2rem", marginBottom: "1.5rem" }}>
              Freshly baked breads, pastries & coffee every morning.
            </p>
            <button 
             style={{
              backgroundColor: isHovered ? "#e1c699" : "#f5deb3",  // Slightly darker on hover
              color: "#5a3e1b",
              border: "none",
              padding: "0.8rem 1.5rem",
              borderRadius: "5px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "background-color 0.3s ease, transform 0.3s ease",
              transform: isHovered ? "scale(1.05)" : "scale(1)",
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            >
              Shop Now
            </button>
          </div>
        </section>



      {/* Products Section */}
      <section
  style={{
    padding: "50px 20px",
    backgroundColor: "#fffaf0",
  }}
>
  <h2
    style={{
      textAlign: "center",
      marginBottom: 40,
      fontFamily: "'Playfair Display', serif",
      fontSize: "2rem",
      color: "#5a3e1b",
    }}
  >
    Our Bestsellers
  </h2>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
      maxWidth: "1200px",
      margin: "0 auto",
    }}
  >
    {products.map((product) => (
      <div
        key={product.id}
        style={{
          border: "1px solid #eee",
          borderRadius: 12,
          padding: 20,
          textAlign: "center",
          backgroundColor: "white",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-5px)";
          e.currentTarget.style.boxShadow =
            "0 6px 20px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow =
            "0 2px 8px rgba(0,0,0,0.1)";
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            maxWidth: "180px",
            height: "auto",
            borderRadius: 8,
            marginTop: 10,
          }}
        />
        <h3
          style={{
            fontFamily: "'Playfair Display', serif",
            margin: "10px 0",
          }}
        >
          {product.name}
        </h3>
        <p style={{ color: "#555", fontSize: "0.95rem", margin: "8px 0" }}>
          {product.description}
        </p>
        <p
          style={{
            fontWeight: "bold",
            color: "#5a3e1b",
            fontSize: "1.1rem",
          }}
        >
          {product.price}
        </p>
      </div>
    ))}
  </div>
</section>


      {/* About Section */}
     <About />

     {/* Contact Section */}
<section 
  id="contact" 
  style={{ 
    backgroundColor: "#fffaf0",
    padding: "50px 20px",
    borderTop: "3px solid #e1c699"
  }}
>
  <h2 
    style={{ 
      textAlign: "center",
      fontFamily: "'Playfair Display', serif",
      fontSize: "2rem",
      color: "#5a3e1b",
      marginBottom: "30px"
    }}
  >
    Contact Us
  </h2>

  <div 
    style={{ 
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "30px",
      maxWidth: "1000px",
      margin: "0 auto"
    }}
  >
    {/* Contact Form - brand colors */}
    <form
      onSubmit={(e) => e.preventDefault()}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "14px",
        background: "#f5deb3",         // matches site accent
        color: "#5a3e1b",               // brand text color
        padding: "22px",
        borderRadius: "12px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
        border: "1px solid #e1c699"
      }}
    >
      <label style={{ fontWeight: 700 }}>Your Name</label>
      <input
        type="text"
        required
        placeholder="Jane Dough"
        style={{
          padding: "11px",
          borderRadius: "8px",
          border: "1px solid #e1c699",
          background: "#fffaf0",
          outline: "none"
        }}
        onFocus={(e) => (e.currentTarget.style.border = "1px solid #5a3e1b")}
        onBlur={(e) => (e.currentTarget.style.border = "1px solid #e1c699")}
      />

      <label style={{ fontWeight: 700 }}>Your Email</label>
      <input
        type="email"
        required
        placeholder="you@example.com"
        style={{
          padding: "11px",
          borderRadius: "8px",
          border: "1px solid #e1c699",
          background: "#fffaf0",
          outline: "none"
        }}
        onFocus={(e) => (e.currentTarget.style.border = "1px solid #5a3e1b")}
        onBlur={(e) => (e.currentTarget.style.border = "1px solid #e1c699")}
      />

      <label style={{ fontWeight: 700 }}>Your Message</label>
      <textarea
        rows={5}
        required
        placeholder="Hello Sunrise Bakery..."
        style={{
          padding: "11px",
          borderRadius: "8px",
          border: "1px solid #e1c699",
          background: "#fffaf0",
          outline: "none",
          resize: "vertical"
        }}
        onFocus={(e) => (e.currentTarget.style.border = "1px solid #5a3e1b")}
        onBlur={(e) => (e.currentTarget.style.border = "1px solid #e1c699")}
      />

      <button
        type="submit"
        style={{
          backgroundColor: "#5a3e1b",
          color: "white",
          border: "none",
          padding: "12px 16px",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "transform .2s ease, opacity .2s ease"
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.98)")}
        onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        Send Message
      </button>
    </form>

    {/* Map - keyless embed with fallback link */}
    <div
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
        border: "1px solid #e1c699",
        minHeight: "360px"
      }}
    >
      <iframe
        title="Sunrise Bakery Location"
        src={
          "https://www.google.com/maps?q=" +
          encodeURIComponent("123 Baker Street, Newport, NP20 1LP") +
          "&output=embed"
        }
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: "360px" }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div style={{ padding: "8px 12px", background: "#fffaf0" }}>
        <a
          href={
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent("123 Baker Street, Newport, NP20 1LP")
          }
          target="_blank"
          rel="noreferrer"
          style={{ color: "#5a3e1b", fontWeight: 600, textDecoration: "underline" }}
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  </div>
</section>
      {/* Footer */}
      <footer 
        style={{ 
          backgroundColor: "#5a3e1b", 
          color: "white", 
          padding: "20px 0", 
          textAlign: "center" 
        }}
      >
        <p style={{ margin: 0 }}>
          &copy; {new Date().getFullYear()} Sunrise Bakery. All rights reserved.
        </p>
      </footer>

    </div>
    </>
  )
}

export default App
