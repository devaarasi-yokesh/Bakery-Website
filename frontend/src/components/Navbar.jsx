


function Navbar() {
  return (
    <nav style={{
      position: "sticky",
      top: 0,
      backgroundColor: "#f5deb3",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      zIndex: 1000
    }}>
      {/* Logo */}
      <img 
        src="/logo_wheat_stalk.png" 
        alt="Sunrise Bakery Logo" 
        style={{
          height: "40px",
          width: "auto",
          objectFit: "contain",
          cursor: "pointer"
        }}
      />

      {/* Links */}
      <ul 
      className="nav-links"
      style={{
        listStyle: "none",
        display: "flex",
        gap: "50px",
        margin: 0,
        padding: 0,
        fontFamily: "'Lato', sans-serif",
        fontWeight: "bold",
        color: "#5a3e1b"
      }}>
        {["Home", "Menu", "About", "Contact"].map(link => (
          <li
            key={link}
        
          >
            {link}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
