

function About() {
  
    // Sample data for process steps and bakers
    const processSteps = [
  { name: "Mixing", image: "/mixing.png" },
  { name: "Baking", image: "/baking.png" },
  { name: "Serving Fresh", image: "/serving_fresh.png" },
    ];

    // Sample data for bakers
    const bakers = [
  { 
    name: "Alice Johnson", 
    role: "Head Baker", 
    image: "/baker_One.jpg", 
    bio: "Alice has 10 years of experience crafting artisanal bread." 
  },
  { 
    name: "Mark Lee", 
    role: "Pastry Chef", 
    image: "/baker_two.jpg", 
    bio: "Mark specializes in flaky croissants and decadent pastries." 
  },
  { 
    name: "Kennedy Kim", 
    role: "Baker", 
    image: "/baker_three.png", 
    bio: "Sophia brings creativity and passion to every batch of bread." 
  },
];


    return (      
        <>
        {/* About Section */}
        <section style={{ background: "#fff8dc", padding: 20, marginTop: 30, borderRadius: 8, color: "#5a3e1b" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", marginBottom: "1rem" }}>About Us 🍞</h2>

        {/* Intro Story */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
            <p style={{ maxWidth: 600, margin: "0 auto", fontSize: "1rem" }}>
            Sunrise Bakery has been serving the community with fresh bread and pastries since 1995. Founded by Jane & John Dough, we combine traditional recipes with organic ingredients to bring warmth to every bite.
            </p>
            <img
            src="/storefront.png"
            alt="Founders or storefront"
            style={{ marginTop: 15, borderRadius: 12, width: "100%", maxWidth: 400 }}
            />
        </div>

        {/* Our Values */}
        <div style={{ display: "flex", justifyContent: "center", gap: 40, flexWrap: "wrap", marginBottom: 20 }}>
            <div style={{ textAlign: "center" }}>
            <span role="img" aria-label="wheat" style={{ fontSize: "2rem" }}>🌾</span>
            <p>Organic Ingredients</p>
            </div>
            <div style={{ textAlign: "center" }}>
            <span role="img" aria-label="recipe" style={{ fontSize: "2rem" }}>🥖</span>
            <p>Traditional Recipes</p>
            </div>
            <div style={{ textAlign: "center" }}>
            <span role="img" aria-label="community" style={{ fontSize: "2rem" }}>🤝</span>
            <p>Community Focus</p>
            </div>
        </div>

        {/* Our Process */}
        <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", textAlign: "center", marginBottom: 10 }}>Our Process 🥐</h3>
            <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap" }}>
            {processSteps.map((step, index) => (
                <div key={index} style={{ textAlign: "center" }}>
                <img
                    src={step.image}
                    alt={step.name}
                    style={{ borderRadius: 12, marginBottom: 5, width: 150, height: 150, objectFit: "cover" }}
                />
                <p>{step.name}</p>
                </div>
            ))}
            </div>
        </div>

        {/* Meet the Team */}
        <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", textAlign: "center", marginBottom: 10 }}>Meet the Team 👩‍🍳</h3>
            <div style={{ display: "flex", justifyContent: "center", gap: 20, flexWrap: "wrap" }}>
            {bakers.map((baker, index) => (
                <div key={index} style={{ textAlign: "center", maxWidth: 200 }}>
                    <img 
                        src={baker.image} 
                        alt={baker.name} 
                        style={{ borderRadius: "50%", width: 150, height: 150, objectFit: "cover", marginBottom: 10 }} 
                    />
                    <h3>{baker.name}</h3>
                    <p style={{ fontStyle: "italic", marginBottom: 5 }}>{baker.role}</p>
                    <p style={{ fontSize: "0.9rem", color: "#5a3e1b" }}>{baker.bio}</p>
                    </div>
            ))}
            </div>
        </div>

        {/* Call to Action */}
       <section
            style={{
                position: "relative",
                background: "#f5deb3",
                textAlign: "center",
                padding: "60px 20px",
                borderRadius: 12,
                marginTop: 30,
                overflow: "hidden"
            }}
            >
            {/* Subtle background image */}
            <img 
                src="/CTA_BG.png" 
                alt="Fresh Bread Background" 
                style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.3,
                zIndex: 0
                }}
            />

            <div style={{ position: "relative", zIndex: 1 }}>
                <h2 style={{ fontSize: "2rem", marginBottom: "1rem", fontFamily: "'Playfair Display', serif" }}>
                Taste the Freshness Today!
                </h2>
                <p style={{ fontSize: "1.1rem", marginBottom: "2rem" }}>
                Visit Sunrise Bakery or order online to enjoy freshly baked bread, pastries, and coffee every morning.
                </p>

                {/* Buttons */}
                <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
                <button
                    style={{
                    backgroundColor: "#e1c699",
                    color: "#5a3e1b",
                    border: "none",
                    padding: "1rem 2rem",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    fontSize: "1rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "background-color 0.3s ease, transform 0.3s ease"
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#d4b885"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#e1c699"}
                >
                    🥖  Order Online
                </button>

                <button
                    style={{
                    backgroundColor: "#fff8dc",
                    color: "#5a3e1b",
                    border: "1px solid #5a3e1b",
                    padding: "1rem 2rem",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    fontSize: "1rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    transition: "background-color 0.3s ease, transform 0.3s ease"
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#f0e4c2"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#fff8dc"}
                    onClick={() => window.open("https://goo.gl/maps/yourbakeryaddress", "_blank")}
                >
                    ☕ Visit Us
                </button>
                </div>
            </div>
</section>



        </section>
        </>
    );
    }   ;

    export default About;

