import "./Mainbar.css";
import React from "react";
import { assets } from "../../assets/assets";
function Mainbar() {
  return (
    <div className="main">
      {" "}
      <div className="nav">
        {" "}
        <p> gemini</p> <img src={assets.user_icon} alt="" />{" "}
      </div>{" "}
      <div className="main-container">
        {" "}
        <div className="greet">
          {" "}
          <p>
            {" "}
            <span>Hello Hamuthase</span>{" "}
          </p>{" "}
          <p>How can I help u today?</p>{" "}
        </div>{" "}
        <div className="cards">
          {" "}
          <div className="card">
            {" "}
            <p>Suggest</p> <img src={assets.compass_icon} alt="" />{" "}
          </div>{" "}
          <div className="card">
            {" "}
            <p>Suggest a bulb</p> <img src={assets.bulb_icon} alt="" />{" "}
          </div>{" "}
          <div className="card">
            {" "}
            <p>Suggest a message</p> <img src={assets.message_icon} alt="" />{" "}
          </div>{" "}
          <div className="card">
            {" "}
            <p>Suggest a code</p> <img src={assets.code_icon} alt="" />{" "}
          </div>{" "}
        </div>{" "}
        <div className="main-bottom">
          {" "}
          <div className="search-box">
            {" "}
            <input type="text" placeholder="Enter prompt" />{" "}
            <div>
              {" "}
              <img src={assets.gallery_icon} alt="" />{" "}
              <img src={assets.mic_icon} alt="" />{" "}
              <img src={assets.send_icon} alt="" />{" "}
            </div>{" "}
          </div>{" "}
          <p className="bottom-info"> </p>{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
export default Mainbar;
