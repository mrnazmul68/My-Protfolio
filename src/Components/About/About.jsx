import React from "react";

import "./About.css";
import main_img from "../../assets/main_img.png";
import { motion } from "framer-motion";
import theme_pattern from "../../assets/theme_pattern.svg";

import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaPython,
  FaReact,
} from "react-icons/fa";

const About = () => {
  return (
    <div id="about" className="about">
      <div className="about_tittle">
        <motion.h1
          initial={{ y:5, opacity: 0 }}
          whileInView={{y:0, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.7, delay:0.4, ease:"linear"}}
        >
          About
        </motion.h1>

        <img src={theme_pattern} alt="" />
      </div>

      <div className="about_sections">
        <div className="about_left">
          <div className="about_pera">
            <motion.p
              initial={{ x: -100, opacity: 0 }} // start offscreen
              whileInView={{ x: 0, opacity: 1 }} // slide in & fade
              viewport={{ once: false }} // <-- animate every time it comes into view
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              I am an experienced Frontend Developer with over a decade of
              professional expertise in the field. Throughout my career, I have
              had the privilege of collaborating with prestigious organizations,
              contributing to their success and growth.
            </motion.p>

            <motion.p
              initial={{ x: -100, opacity: 0 }} // start offscreen
              whileInView={{ x: 0, opacity: 1 }} // slide in & fade
              viewport={{ once: false }} // <-- animate every time it comes into view
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              My passion for frontend development is not only reflected in my
              extensive experience but also in the enthusiasm and dedication I
              bring to each project.
            </motion.p>
          </div>

          <motion.div
            initial={{ x: -100, opacity: 0 }} // start offscreen
            whileInView={{ x: 0, opacity: 1 }} // slide in & fade
            viewport={{ once: false }} // <-- animate every time it comes into view
            transition={{ duration: 0.5, delay: 0.2 }}
            className="about_skills"
          >
            <div className="about_skill">
              <p>
                <FaHtml5 style={{ color: "#E34F26" }} title="HTML5" />
                HTML
              </p>

              <hr style={{ width: "60%" }} />
            </div>

            <div className="about_skill">
              <p>
                <FaCss3Alt
                  style={{ color: "#1572B6", marginRight: "6px" }}
                  title="CSS3"
                />
                CSS
              </p>

              <hr style={{ width: "60%" }} />
            </div>

            <div className="about_skill">
              <p>
                <FaJsSquare
                  style={{ color: "#F7DF1E", marginRight: "6px" }}
                  title="JavaScript"
                />
                JavaScript
              </p>

              <hr style={{ width: "40%" }} />
            </div>

            <div className="about_skill">
              <p>
                <FaReact
                  style={{ color: "#61DAFB", marginRight: "6px" }}
                  title="ReactJS"
                />
                React Js
              </p>

              <hr style={{ width: "70%" }} />
            </div>

            <div className="about_skill">
              <p>
                <FaPython
                  style={{ color: "#3776AB", marginRight: "6px" }}
                  title="Python"
                />
                Python
              </p>

              <hr style={{ width: "30%" }} />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ x: 100, opacity: 0 }} // start offscreen
          whileInView={{ x: 0, opacity: 1 }} // slide in & fade
          viewport={{ once: false }} // <-- animate every time it comes into view
          transition={{ duration: 0.3, delay: 0.2 }}
          className="about_right"
        >
          <img src={main_img} alt="" />
        </motion.div>
      </div>

      <div className="achivements">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, ease: "linear", delay: 0.2 }}
          className="achivement"
        >
          <h1>6+</h1>

          <p>MONTHS OF EXPERIENCE</p>
        </motion.div>

        <hr className="achivement-hr" />

        <motion.div
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.4, ease: "linear" }}
          className="achivement"
        >
          <h1>70+</h1>

          <p>PROJECTS COMPLETED</p>
        </motion.div>

        <hr className="achivement-hr" />

        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6, ease: "linear", delay: 0.2 }}
          className="achivement"
        >
          <h1>14+</h1>

          <p>HAPPY CLIENTS</p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
