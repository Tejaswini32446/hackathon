import React, { useState } from "react";
import "./Dashboard.css";
import Overview from "./Overview";
import ActivityFeed from "./ActivityFeed";
import Messages from "./Messages";
import Projects from "./Projects";
import Collaborators from "./Collaborators";
import Profiles from "./Profiles";
import Resources from "./Resources";
import ContactUs from "./ContactUs";

const Dashboard = ({ goLogin }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "activity":
        return <ActivityFeed />;
      case "messages":
        return <Messages />;
      case "projects":
        return <Projects />;
      case "collaborators":
        return <Collaborators />;
      case "profiles":
        return <Profiles />;
      case "resources":
        return <Resources />;
      case "contact":
        return <ContactUs />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="dashboard-container">

      {/* TOP HEADER */}
      <header className="top-header">
        <h2>Academic Research Collaboration</h2>

        <button className="logout-btn" onClick={goLogin}>
          Logout
        </button>
      </header>

      {/* MAIN BODY */}
      <div className="main-layout">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <p className="sidebar-title">Academic Research Collaboration</p>

          <ul>
            <li onClick={() => setActiveTab("overview")}
              className={activeTab === "overview" ? "active" : ""}>
              Overview
            </li>

            <li onClick={() => setActiveTab("activity")}
              className={activeTab === "activity" ? "active" : ""}>
              Activity Feed
            </li>

            <li onClick={() => setActiveTab("messages")}
              className={activeTab === "messages" ? "active" : ""}>
              Messages <span className="badge">8</span>
            </li>

            <li onClick={() => setActiveTab("projects")}
              className={activeTab === "projects" ? "active" : ""}>
              Projects
            </li>

            <li onClick={() => setActiveTab("collaborators")}
              className={activeTab === "collaborators" ? "active" : ""}>
              Collaborators
            </li>

            <li onClick={() => setActiveTab("profiles")}
              className={activeTab === "profiles" ? "active" : ""}>
              Profiles
            </li>

            <li onClick={() => setActiveTab("resources")}
              className={activeTab === "resources" ? "active" : ""}>
              Resources
            </li>

            <li onClick={() => setActiveTab("contact")}
              className={activeTab === "contact" ? "active" : ""}>
              Contact Us
            </li>
          </ul>
        </aside>

        {/* RIGHT CONTENT */}
        <main className="content-area">{renderContent()}</main>

      </div>
    </div>
  );
};

export default Dashboard;
