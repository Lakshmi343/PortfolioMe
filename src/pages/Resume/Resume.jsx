// import React from 'react';
// import { FaBookReader, FaRegBookmark } from "react-icons/fa";
// import TimelineItem from './TimelineItem';
// import Lakshmi from "../../assets/LAKSHMI_K_.pdf";


// const Resume = () => {
//   return (
//     <section>
//       <header>
//         <h2 className="h2 article-title">Resume</h2>
//       </header>

//       <div className="timeline">
//         <div className="title-wrapper">
//           <div className="icon-box">
//             <FaBookReader />
//           </div>
//           <h3 className="h3">Education</h3>
//         </div>
//         <ol className="timeline-list">
//           <TimelineItem
//             title="University of Calicut"
//             date="2020 — 2023"
//             description="Completed BCA from the University of Calicut at CHMK Government College, Tanur."
//           />
//           <TimelineItem
//             title="Higher Secondary"
//             date="2018 — 2020"
//             description="Completed Higher Secondary education with a focus on computer commerce."
//           />
//         </ol>
//       </div>

//       <div className="timeline">
//         <div className="title-wrapper">
//           <div className="icon-box">
//             <FaRegBookmark />
//           </div>
//           <h3 className="h3">Experience</h3>
//         </div>
//         <ol className="timeline-list">
//           <TimelineItem
//             title="Software Developer "
//             date="2024 — Present"
//             description="Worked as a Software Developer at Mashuptech, specializing in full-stack web development using the MERN stack. Focused on designing and implementing scalable web application solutions with expertise in React.js, Node.js, Express.js, and MongoDB. Contributed to developing dynamic user interfaces and robust backend services while ensuring code quality and optimizing performance. Additionally, engaged in academic projects and provided guidance to students, supporting their learning and project development."
//           />
//           <TimelineItem
//             title="Software Developer Cum Trainer"
//             date="2023 — 2024 (9 months)"
//             description="Software Developer cum Trainer at Futuro IT Solutions, responsible for developing full-stack applications and delivering technical training. Previously worked as a MERN Stack Intern at Sofftronics Calicut, gaining hands-on experience in web development and project management."
//           />
//           <TimelineItem
//             title="Software Developer Intern"
//             date="2023 — 2024 (6 months)"
//             description="Completed a 6-month internship as a MERN Stack Intern at Sofftronics Calicut, where I gained hands-on experience in developing and maintaining web applications using MongoDB, Express.js, React.js, and Node.js."
//           />
//         </ol>
//       </div>
//       <div className="resume-btn">
//         <a
//           href={Lakshmi}
//           download="Lakshmi_Resume.pdf"
//           className="resume-btn"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Download Resume
//         </a>
//       </div>

//     </section>
//   );
// };

// export default Resume;
import React from 'react';
import { FaBookReader, FaRegBookmark } from "react-icons/fa";
import TimelineItem from './TimelineItem';
import Lakshmi from "../../assets/LAKSHMI_K_.pdf";

const Resume = () => {
  return (
    <section>
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>

      {/* EDUCATION */}
      <div className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <FaBookReader />
          </div>
          <h3 className="h3">Education</h3>
        </div>

        <ol className="timeline-list">
          <TimelineItem
            title="University of Calicut"
            date="2020 — 2023"
            description="Completed BCA from CHMK Government College, Tanur under the University of Calicut."
          />
          <TimelineItem
            title="Higher Secondary"
            date="2018 — 2020"
            description="Completed Higher Secondary education with a focus on Computer Commerce."
          />
        </ol>
      </div>

      {/* EXPERIENCE */}
      <div className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <FaRegBookmark />
          </div>
          <h3 className="h3">Experience</h3>
        </div>

        <ol className="timeline-list">

          <TimelineItem
            title="MERN Stack Developer, Right Soft"
            date="2025 — Present | Kochi"
            description="Currently working as a MERN Stack Developer handling multiple client and academic projects including job portals and CV management dashboards. Responsible for building and maintaining full-stack applications, collaborating with clients, ensuring timely delivery, and guiding junior developers while maintaining clean and reusable code."
          />

          <TimelineItem
            title="Junior Software Developer, MashupTech"
            date="2024 — 2025 | Infopark Kochi"
            description="Worked on real-world client projects such as Construction Site Management, LMS, and Plantation Management systems. Developed responsive UIs and scalable full-stack applications using MERN stack technologies."
          />

          <TimelineItem
            title="MERN Stack Trainer cum Developer, Futuro IT Solutions"
            date="2023 — 2024 | Kochi"
            description="Delivered MERN and JavaScript training sessions, conducted workshops, and guided students in project development. Collaborated with teams, provided technical support, and managed projects using Git and GitHub."
          />

          <TimelineItem
            title="MERN Stack Developer Intern, Softronics"
            date="2023 | Calicut"
            description="Completed a 6-month internship gaining hands-on experience in full-stack development using MongoDB, Express.js, React.js, and Node.js. Also assisted in training sessions and team-based project development."
          />

        </ol>
      </div>

      {/* DOWNLOAD BUTTON */}
      <div className="resume-btn">
        <a
          href={Lakshmi}
          download="Lakshmi_Resume.pdf"
          className="resume-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download Resume
        </a>
      </div>

    </section>
  );
};

export default Resume;