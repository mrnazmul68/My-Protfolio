import React from "react";
import "./Hero.css";
import main_withbg from '../../assets/main_withbg.png'

const Hero = () => {
  return (
    <div id="home" className="hero">
      <img src={main_withbg} alt="" />
      <h1>
        I am <span>Nazmul Islam Mazumdar</span>, <br />I am from Bangladesh
      </h1>
      <p>
        I am developing website since 6 months, beside my study I am learning
        web development. <br />I want to be a good developer and wants to earn a
        lot of money.
      </p>
      <div className="buttons">
        <div className="connect-with-me">Connect with me</div>
        <div className="my-resume">My resume</div>
      </div>
    </div>
  );
};

export default Hero;