import React from 'react';
import { FaBookReader, FaRegBookmark } from "react-icons/fa";
import TimelineItem from './TimelineItem';


const Resume = () => {
  return (
    <section>
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      <div className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <FaBookReader />
          </div>
          <h3 className="h3">Education</h3>
        </div>
        <ol className="timeline-list">
          <TimelineItem
            title="University of calicut"
            date="2020— 2023"
            description="Completed BCA from the University of Calicut at CHMK Government College, Tanur,."
          />
          <TimelineItem
            title="Higher Secondary "
            date="2018 — 2020"
            description=" completed Higher Secondary education with a focus on computer commerce.."
          />
          
        </ol>
      </div>

      <div className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <FaRegBookmark />
          </div>
          <h3 className="h3">Experience</h3>
        </div>
        <ol className="timeline-list">
        <TimelineItem
            title="Project guid cum trainer "
            date="2025-prsent"
            description="Currently working as a Project Guide cum Trainer at Right Soft Options, mentoring and guiding students in full-stack web development projects using the MERN stack. Responsible for training on technologies including React.js, Node.js, Express.js, and MongoDB, while ensuring the design and implementation of scalable web application solutions. Focused on providing technical guidance, code reviews, and best practices for project development."
          />
          <TimelineItem
            title="Software Developer "
            date="2024 — 2025(6 months)"
            description="Worked as a Software Developer at Mashuptech, specializing in full-stack web development using the MERN stack. Focused on designing and implementing scalable web application solutions with expertise in React.js, Node.js, Express.js, and MongoDB. Contributed to developing dynamic user interfaces and robust backend services while ensuring code quality and performance optimization"
          />
          <TimelineItem
            title="Software Developer  Cum Trainer"
            date="2023 — 2024(9 months)"
            description="Software Developer cum Trainer at Futuro IT Solutions, responsible for developing full-stack applications and delivering technical training. Previously worked as a MERN Stack Intern at Sofftronics Calicut, gaining hands-on experience in web development and project management.."
          />
          <TimelineItem
            title="software developer intern"
            date="2023 — 2024(6 month)"
            description="Completed a 6-month internship as a MERN Stack Intern at Sofftronics Calicut, where I gained hands-on experience in developing and maintaining web applications using MongoDB, Express.js, React.js, and Node.js."
          />
        </ol>
      </div>

      
    </section>
  );
};

export default Resume;
