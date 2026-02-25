import React, { useState } from "react";
import "./Contact.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  const [result, setResult] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setResult("Sending...");

    const formData = new FormData(event.target);
    formData.append("access_key", "c2854485-eb7d-4ee3-a6b8-dc01b39a28c9");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent Successfully 🚀");
      event.target.reset();
    } else {
      setResult("Something went wrong ❌");
    }

    setLoading(false);
    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <div id="contact" className="contact">
      <div className="contact_tittle">
        <h1>Contact</h1>
        <img src={theme_pattern} alt="" />
      </div>

      <div className="all-contact">
        <div className="left">
          <h1>Let's talk</h1>
          <p>
            I'm currently available to take on new projects. Feel free to send
            me a message.
          </p>
          <h3>
            <FaEnvelope style={{ marginRight: "8px", color: "#ff4500" }} />
            mrnazmul68@gmail.com
          </h3>
          <h3>
            <FaPhone style={{ marginRight: "8px", color: "#ff4500" }} />
            01332637252
          </h3>
          <h3>
            <FaMapMarkerAlt style={{ marginRight: "8px", color: "#ff4500" }} />
            Paschimgaon, Laksam, Cumilla
          </h3>
          <div className="social-icons">
            <a
              href="https://www.facebook.com/nazmul.mazumdar.2025"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/nzmu_lislam/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://youtube.com/yourchannel"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaYoutube />
            </a>
            <a
              href="https://www.linkedin.com/in/nazmul-islam-340bb8390/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        <div className="right">
          <form onSubmit={onSubmit}>
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name..."
              required
            />

            <label>Your Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email..."
              required
            />

            <label>Your Message</label>
            <textarea
              name="message"
              placeholder="Enter your message..."
              required
            ></textarea>

            <button type="submit" className="submit_btn" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>

      {showPopup && <div className="popup-message">{result}</div>}
    </div>
  );
};

export default Contact;
