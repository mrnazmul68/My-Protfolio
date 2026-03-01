import React, { useState, useEffect } from "react";
import "./Nav.css";
import underline from "../../assets/nav_underline.svg";
import AnchorLink from "react-anchor-link-smooth-scroll";
import theme_pattern from "../../assets/theme_pattern.svg";

const Nav = () => {
  const [menu, setMenu] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMenu = (tab) => {
    setMenu(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <div id="nav" className={scrolled ? "navbar active" : "navbar"}>
      <div className="navbar_logo">
        <h1>Nazmul</h1>
        <img src={theme_pattern} alt="" />
      </div>
      

    
      <div className="nav-mob-open" onClick={toggleMenu}>
        {isMobileMenuOpen ? "✕" : "☰"}
      </div>

      <ul className={isMobileMenuOpen ? "nav-menu nav-menu-mobile" : "nav-menu"}>
        <li>
          <AnchorLink href="#home">
            <p onClick={() => closeMenu("home")}>Home</p>
          </AnchorLink>
          {menu === "home" && <img src={underline} alt="" />}
        </li>

        <li>
          <AnchorLink href="#about">
            <p onClick={() => closeMenu("about")}>About</p>
          </AnchorLink>
          {menu === "about" && <img src={underline} alt="" />}
        </li>

        <li>
          <AnchorLink href="#services">
            <p onClick={() => closeMenu("services")}>Services</p>
          </AnchorLink>
          {menu === "services" && <img src={underline} alt="" />}
        </li>

        <li>
          <AnchorLink href="#works">
            <p onClick={() => closeMenu("works")}>Works</p>
          </AnchorLink>
          {menu === "works" && <img src={underline} alt="" />}
        </li>

        <li>
          <AnchorLink href="#contact">
            <p onClick={() => closeMenu("contact")}>Contact</p>
          </AnchorLink>
          {menu === "contact" && <img src={underline} alt="" />}
        </li>
      </ul>

      <div className="contact-with-me"><AnchorLink style={{textDecoration:"none", color:"black", fontWeight:"bold"}} href="#contact">
            <p onClick={() => closeMenu("contact")}>Send Message</p>
          </AnchorLink></div>
    </div>
  );
};

export default Nav;