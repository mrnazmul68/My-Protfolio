import React from 'react';
import './Works.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import project_1 from '../../assets/project_1.svg';
import project_2 from '../../assets/project_2.svg';
import project_3 from '../../assets/project_3.svg';
import project_4 from '../../assets/project_4.svg';
import project_5 from '../../assets/project_5.svg';
import project_6 from '../../assets/project_6.svg';
import { motion } from "motion/react";

const Works = () => {
    const projects = [project_1, project_6, project_5, project_4, project_3, project_2];

    // Parent container variant to stagger children
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2, // Delay between each project appearing
            },
        },
    };

    // Individual project variant
    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: "easeOut" }
        },
    };

    return (
        <div id='works' className="works">
            <div className="works_tittle">
                <h1>My Latest Works</h1>
                <img src={theme_pattern} alt="" />
            </div>

            <motion.div 
                className="all_works"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.1 }}
            >
                {projects.map((img, index) => (
                    <motion.div 
                        key={index} 
                        className="project"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }} // Smooth hover effect
                        whileTap={{ scale: 0.95 }}
                    >
                        <img src={img} alt={`Project ${index + 1}`} />
                    </motion.div>
                ))}
            </motion.div>

            <motion.button 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.1 }}
                className="show_more"
            >
                Show More
            </motion.button>
        </div>
    );
};

export default Works;