import React from "react";
import "./Service.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import { motion } from "motion/react";

const Service = () => {
  const services = [
    { id: "01", title: "Web design", desc: "Web development is the process of building, programming..." },
    { id: "02", title: "Graphics design", desc: "Web development is the process of building, programming..." },
    { id: "03", title: "Social Media", desc: "Web development is the process of building, programming..." },
    { id: "04", title: "App design", desc: "Web development is the process of building, programming..." },
    { id: "05", title: "Digital marketing", desc: "Web development is the process of building, programming..." },
    { id: "06", title: "Content writing", desc: "Web development is the process of building, programming..." },
  ];


  const slideIn = {
    hidden: (direction) => ({
      x: direction === "left" ? -100 : 100,
      opacity: 0,
    }),
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15, duration: 0.8 },
    },
  };

  return (
    <div id="services" className="service">
      <div className="service_tittle">
        <h1>My Services</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="all_service_container">
        {services.map((service, index) => {
          const isMobile = window.innerWidth <= 768;
          let direction = "left";
          
          if (isMobile) {
            direction = index % 2 === 0 ? "left" : "right";
          } else {
            if (index % 3 === 0) direction = "left";
            else if (index % 3 === 2) direction = "right";
            else direction = "center"; 
          }

          return (
            <motion.div
              key={index}
              custom={direction}
              initial={direction === "center" ? { opacity: 0 } : "hidden"}
              whileInView={direction === "center" ? { opacity: 1 } : "visible"}
              viewport={{ once: false, amount: 0.2 }}
              variants={slideIn}
              className="container"
            >
              <h2>{service.id}</h2>
              <h1>{service.title}</h1>
              <p>{service.desc}</p>
              <button>Read More...</button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Service;