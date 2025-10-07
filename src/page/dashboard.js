import React from "react";

const Dashboard = () => {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif", 
        backgroundColor: "#f0f2f5", 
      }}
    >
      {}
      <aside
        style={{
          width: "260px", 
          backgroundColor: "#2c3e50", 
          color: "#ecf0f1", 
          padding: "25px 20px",
          boxShadow: "2px 0 8px rgba(0, 0, 0, 0.1)", 
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h3
          style={{
            marginTop: 0,
            marginBottom: "30px",
            color: "#3498db", 
            fontSize: "1.6em",
            fontWeight: "600",
            textAlign: "center",
          }}
        >
          Inventory
        </h3>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {[
            "Home",
            "Inventory",
            "Products",
            "Orders",
            "Customers",
            "Reports",
            "Settings",
          ].map((item) => (
            <li key={item} style={{ marginBottom: "10px" }}>
              <a
                href="#"
                style={{
                  color: "#ecf0f1",
                  textDecoration: "none",
                  padding: "12px 15px",
                  display: "block",
                  borderRadius: "5px",
                  transition: "background-color 0.3s ease, color 0.3s ease",
                  
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#34495e";
                  e.currentTarget.style.color = "#ffffff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#ecf0f1";
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      {}
      <main
        style={{
          flexGrow: 1,
          padding: "30px", 
          backgroundColor: "#ffffff", 
          margin: "20px", 
          borderRadius: "8px", 
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)", 
        }}
      >
        <h1
          style={{
            fontSize: "2.5em",
            color: "#333",
            marginBottom: "15px",
            borderBottom: "2px solid #eee",
            paddingBottom: "10px",
          }}
        >
          Welcome Home!
        </h1>
        <p style={{ fontSize: "1.1em", lineHeight: "1.6", color: "#555" }}>
          This is the Inventory Management System of our Group. Here, you'll find an overview of our stock, recent activities, and quick access to key functionalities.
        </p>
        <p style={{ fontSize: "1.1em", lineHeight: "1.6", color: "#555" }}>
          Stay organized, track your products, and manage your orders efficiently.
        </p>
        {}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          <div
            style={{
              backgroundColor: "#e8f4f8",
              padding: "20px",
              borderRadius: "8px",
              borderLeft: "5px solid #3498db",
            }}
          >
            <h4 style={{ color: "#3498db", marginBottom: "10px" }}>Total Products</h4>
            <p style={{ fontSize: "1.8em", fontWeight: "bold", color: "#333" }}>1,245</p>
          </div>
          <div
            style={{
              backgroundColor: "#e8f8ed",
              padding: "20px",
              borderRadius: "8px",
              borderLeft: "5px solid #2ecc71",
            }}
          >
            <h4 style={{ color: "#2ecc71", marginBottom: "10px" }}>Pending Orders</h4>
            <p style={{ fontSize: "1.8em", fontWeight: "bold", color: "#333" }}>23</p>
          </div>
          <div
            style={{
              backgroundColor: "#fdf3e8",
              padding: "20px",
              borderRadius: "8px",
              borderLeft: "5px solid #f1c40f",
            }}
          >
            <h4 style={{ color: "#f1c40f", marginBottom: "10px" }}>Low Stock Alerts</h4>
            <p style={{ fontSize: "1.8em", fontWeight: "bold", color: "#333" }}>7</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;