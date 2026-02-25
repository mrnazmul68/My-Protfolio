import React from "react";
import "./Service.css";
import theme_pattern from "../../assets/theme_pattern.svg";
const Service = () => {
  return (
    <div id="services" className="service">
      <div className="service_tittle">
        <h1>My Services</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="all_service_container">
        <div className="container">
          <h2>01</h2>
          <h1>Web design</h1>
          <p>Web development is the process of building, programming...</p>
          <button>Read More...</button>
        </div>
        <div className="container">
          <h2>02</h2>
          <h1>Graphics design</h1>
          <p>Web development is the process of building, programming...</p>
          <button>Read More...</button>
        </div>
        <div className="container">
          <h2>03</h2>
          <h1>Social Media</h1>
          <p>Web development is the process of building, programming...</p>
          <button>Read More...</button>
        </div>
        <div className="container">
          <h2>04</h2>
          <h1>App design</h1>
          <p>Web development is the process of building, programming...</p>
          <button>Read More...</button>
        </div>
        <div className="container">
          <h2>05</h2>
          <h1>Digital marketing</h1>
          <p>Web development is the process of building, programming...</p>
          <button>Read More...</button>
        </div>
        <div className="container">
          <h2>06</h2>
          <h1>Content writing</h1>
          <p>Web development is the process of building, programming...</p>
          <button>Read More...</button>
        </div>
      </div>
    </div>
  );
};

export default Service;
