import React from "react";
import "./Hero.css";
import main_withbg from "../../assets/main_withbg.png";
import {motion} from "motion/react";

const Hero = () => {
  return (
    <div id="home" className="hero">
      <motion.img
        initial={{y:-100, opacity: 0,}}
        whileInView={{y:0, opacity: 1,}}
        viewport={{ once: false }} 
        transition={{ duration: 0.6, delay: 0.3 }}
        src={main_withbg}
        alt=""
      />
      <motion.h1
      initial={{x:-100, opacity:0}}
      viewport={{once: false}}
      whileInView={{x:0, opacity:1}}
      transition={{duration:0.6, delay:0.1}}
      >
        I am <span>Nazmul Islam Mazumdar</span>, <br />I am from Bangladesh
      </motion.h1>
      <motion.p
      
      initial={{x:100, opacity:0}}
      viewport={{once: false}}
      whileInView={{x:0, opacity:1}}
      transition={{duration:0.6, delay:0.1}}>
        I am developing website since 6 months, beside my study I am learning
        web development. <br />I want to be a good developer and wants to earn a
        lot of money.
      </motion.p>
      <div className="buttons">
        <div className="connect-with-me">Connect with me</div>
        <div className="my-resume">My resume</div>
      </div>
    </div>
  );
};

export default Hero;
