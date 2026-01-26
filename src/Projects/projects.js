import React from 'react';
import './projects.css';
import { motion } from 'framer-motion';

//Project Data
const projectData = [
  {
    id: 1,
    title: 'Personal Portfolio Website',
    link: 'https://github.com/taylorw0525/personal_website',
    desc: 'A responsive personal portfolio website built using React.js to showcase my projects, skills, and experience.',
  },
  {
    id: 2,
    title: 'USB Flash Drive Encryption',
    link: 'https://github.com/taylorw0525/USB-Flash-Drive-Encryption',
    desc: 'A Bash script that utilizes cryptsetup and LUKS to encrypt and decrypt files on a USB flash drive, ensuring secure data storage and transfer.',
  },
  {
    id: 3,
    title: 'ReelVibes - Mood Based Movie Recommender',
    link: 'https://github.com/taylorw0525/ReelVibes',
    desc: "A web application that recommends movies based on the user's current mood, genre preference, and streaming availability.",
  },
  {
    id: 4,
    title: 'Towson Lost and Found Web App',
    link: 'https://github.com/taylorw0525/towson-lost-and-found-app',
    desc: 'A web application developed for Towson University students to report and search for lost belongings on the TU campus.',
  },
  {
    id: 5,
    title: 'Diabetes SVM Model',
    link: 'https://github.com/taylorw0525/Diabetes-SVM-Model',
    desc: 'A Support Vector Machine model that predicts whether a patient has diabetes based on various health metrics.',
  },
];

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      {/* Background Balls */}
      <div className="projects-bg-container">
        <span className="ball"></span>
        <span className="ball"></span>
        <span className="ball"></span>
        <span className="ball"></span>
        <span className="ball"></span>
        <span className="ball"></span>
        <span className="ball"></span>
        <span className="ball"></span>
      </div>

      {/* Project Title */}
      <h2 className="projects-title">
        <u>Projects</u>
      </h2>

      {/* Scroll Animation */}
      <div className="projects-grid">
        {projectData.map((project, index) => (
          <motion.div
            key={project.id}
            className="project-card"
            // Start state: invisible and moved down/sideways
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            // End state when scrolled into view
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{
              scale: 1.05,
              transition: { duration: 0.2, ease: 'easeOut' }, // Fast transition for hover only
            }}
            // Only trigger the animation once
            viewport={{ once: true, amount: 0.1 }}
            // Stagger the entrance based on the project's index
            transition={{
              duration: 0.4,
              delay: index * 0.1,
              ease: 'easeOut',
            }}
          >
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card-link"
            >
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
