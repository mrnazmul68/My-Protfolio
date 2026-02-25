import React from 'react';
import './Works.css';
import theme_pattern from '../../assets/theme_pattern.svg'
import project_1 from '../../assets/project_1.svg'
import project_2 from '../../assets/project_2.svg'
import project_3 from '../../assets/project_3.svg'
import project_4 from '../../assets/project_4.svg'
import project_5 from '../../assets/project_5.svg'
import project_6 from '../../assets/project_6.svg'
const Works = () => {
    return (
        <div id='works' className="works">
            <div className="works_tittle">
                <h1>My Latest Works</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="all_works">
                <div className="project"><img src={project_1} alt="" /></div>
                <div className="project"><img src={project_6} alt="" /></div>
                <div className="project"><img src={project_5} alt="" /></div>
                <div className="project"><img src={project_4} alt="" /></div>
                <div className="project"><img src={project_3} alt="" /></div>
                <div className="project"><img src={project_2} alt="" /></div>
            </div>
            <button>Show More</button>
            
        </div>
    );
};

export default Works;