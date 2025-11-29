import React from "react";

const MsgItem = ({ name, preview }) => (
  <div style={{
    padding: "15px",
    borderBottom: "1px solid #ddd",
    cursor: "pointer"
  }}>
    <strong>{name}</strong>
    <p style={{ color: "#666", fontSize: "14px" }}>{preview}</p>
  </div>
);

const Messages = () => {
  return (
    <div>
      <h2>Messages</h2>

      <div style={{ display: "flex", marginTop: "20px" }}>

        {/* Left list */}
        <div style={{
          width: "350px",
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          height: "500px",
          overflowY: "auto",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
        }}>

          <input
            type="text"
            placeholder="Search..."
            style={{
              width: "100%", padding: "10px",
              marginBottom: "15px",
              border: "1px solid #ccc",
              borderRadius: "6px"
            }}
          />

          <MsgItem name="Dr. Varshini Rao" preview="Shall we meet tomorrow?" />
          <MsgItem name="Dr. Tejaswini Kumar" preview="Please check the latest paper." />
          <MsgItem name="Dr. Lakshmi Priya" preview="Thanks for your support!" />
        </div>

        {/* Right blank panel */}
        <div style={{
          flexGrow: 1,
          marginLeft: "30px",
          background: "#f5f7fc",
          borderRadius: "10px",
          textAlign: "center",
          paddingTop: "140px"
        }}>
          <h3>Select a conversation to start messaging</h3>
        </div>

      </div>
    </div>
  );
};

export default Messages;
