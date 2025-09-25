import React, { useState } from "react";
import "./sidebar.css";
import { assets } from "../../assets/assets";
function Sidebar() {
  const [extended, setextended] = useState(true);

  return (
    <>
      <div className="sidebar">
        <div className="top">
          <div onClick={() => setextended(!extended)}>
            <img src={assets.menu_icon} alt="" />
          </div>
          {extended && (
            <div className="new-chat">
              <img src={assets.plus_icon} alt="" />
              <p>New Chat</p>
            </div>
          )}
          {extended && (
            <div className="recent">
              <p className="recent-title">Recent</p>
              <div className="recent-entry">
                <img src={assets.message_icon} alt="" />
                <p>what is react</p>
              </div>
            </div>
          )}
        </div>

        <div className="bottom">
          {extended && (
            <div className="bottom-item recent-entry">
              <img src={assets.question_icon} alt="" />
              <p>Help</p>
            </div>
          )}
          {extended && (
            <div className="bottom-item recent-entry">
              <img src={assets.history_icon} alt="" />
              <p>Activity</p>
            </div>
          )}
          {extended && (
            <div className="bottom-item recent-entry">
              <img src={assets.setting_icon} alt="" />
              <p>Setting</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Sidebar;
