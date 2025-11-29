import React from "react";
import "./ActivityFeed.css";

const ActivityFeed = () => {
  return (
    <div className="activity-container">
      <div className="activity-header">
        <button className="create-post-btn">
          <span className="icon">📝</span> Create Activity Post
        </button>
      </div>

      <div className="activity-card">
        <div className="activity-icon">📖</div>
        <h2>No Activity Yet</h2>
        <p>
          Start following researchers and students to see their latest
          publications, awards, and projects here.
        </p>
        <p>
          Go to the Profiles section and click "Follow" on profiles you're
          interested in.
        </p>

        <button className="create-own-post-btn">
          Or Create Your Own Activity Post
        </button>
      </div>
    </div>
  );
};

export default ActivityFeed;
