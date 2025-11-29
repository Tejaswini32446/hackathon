import React from "react";

const Box = ({ number, label }) => (
  <div style={{
    width: "220px", padding: "25px",
    background: "white", borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  }}>
    <h2>{number}</h2>
    <p>{label}</p>
  </div>
);

const Overview = () => {
  return (
    <div>
      <h2>Overview</h2>
      <p>Collaborate with researchers worldwide and track your academic progress.</p>

      <div style={{ display: "flex", gap: "20px", marginTop: "25px" }}>
        <Box number="12" label="Active Projects" />
        <Box number="45" label="Collaborators" />
        <Box number="30" label="Publications" />
        <Box number="5" label="Upcoming Events" />
      </div>
    </div>
  );
};

export default Overview;
