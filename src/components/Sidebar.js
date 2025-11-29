// Sidebar.js
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <Link to="/dashboard/overview">Overview</Link>
      <Link to="/dashboard/activity">Activity Feed</Link>
      <Link to="/dashboard/messages">Messages</Link>
      <Link to="/dashboard/projects">Projects</Link>
      <Link to="/dashboard/collaborators">Collaborators</Link>
      <Link to="/dashboard/profiles">Profiles</Link>
      <Link to="/dashboard/resources">Resources</Link>
      <Link to="/dashboard/contact">Contact Us</Link>
    </div>
  );
}
