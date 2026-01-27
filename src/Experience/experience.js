import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './experience.css';

// Import logos/images
import stsciLogo from './Logos/stsci.png';
import devcomLogo from './Logos/devcom.png';
import tuLogo from './Logos/tu.png';
import esLogo from './Logos/es.png';

// EXPERIENCE CARD INFORMATION
const CardData = [
  {
    id: 1,
    title: 'Space Astronomy Summer Program (SASP) Intern',
    company: 'Space Telescope Science Institute',
    logo: stsciLogo,
    desc: (
      <>
        Refactored and presented <i>CASPER</i>, a Python-based stellar parameter
        estimation tool.
      </>
    ),
  },
  {
    id: 2,
    title: 'Lab Administrator',
    company: 'Towson University CIS TechHub',
    logo: tuLogo,
    desc: 'Provided technical assistance to 1,700+ students and faculty in the CIS Department.',
  },
  {
    id: 3,
    title: 'Astro Scholars Program Intern',
    company: 'Space Telescope Science Institute',
    logo: stsciLogo,
    desc: "Researched and presented performance metrics on UV telescopes to provide an estimate on aperture size/exposure time for NASA's Habitable Worlds Observatory.",
  },
  {
    id: 4,
    title: 'Computer Science Intern',
    company: 'US Army DEVCOM C5ISR Center',
    logo: devcomLogo,
    desc: 'Optimized Large Language Model accuracy by researching and implementing hyperparameter tuning methods.',
  },
  {
    id: 5,
    title: 'Technical Support Specialist',
    company: 'Employment Solutions',
    logo: esLogo,
    desc: 'Delivered frontline customer service and technical support to 30+ end-users daily.',
  },
];

// Experience Card Component
const ExperienceCard = ({ item, isCenter, direction, onClick }) => {
  // Check screen width for responsive math
  const isMobile = window.innerWidth < 768;

  const variants = {
    center: {
      x: '0%',
      scale: isMobile ? 0.85 : 1.1,
      zIndex: 5,
      opacity: 1,
      rotateY: 0,
    },
    // Reduce x to keep side cards from hitting the edge
    left: {
      x: isMobile ? '-25%' : '-60%',
      scale: 0.6,
      zIndex: 2,
      opacity: 0.4,
      rotateY: -20,
    },
    right: {
      x: isMobile ? '25%' : '60%',
      scale: 0.6,
      zIndex: 2,
      opacity: 0.4,
      rotateY: 20,
    },
    hidden: { x: '0%', scale: 0.5, zIndex: 0, opacity: 0 },
  };

  // Determine the current position variant
  const currentPos = isCenter
    ? 'center'
    : direction === 'left'
    ? 'left'
    : 'right';

  // Render the card with motion effects
  return (
    <motion.div
      className="card-3d-container"
      initial="hidden"
      animate={currentPos}
      variants={variants}
      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      onClick={onClick}
    >
      <div className="card-content">
        <div className="icon-box">
          {/* Use the logo if it exists, otherwise use the briefcase emoji */}
          {item.logo ? (
            <img
              src={item.logo}
              alt={`${item.company} logo`}
              className="experience-logo"
            />
          ) : (
            '💼'
          )}
        </div>
        <h3>{item.title}</h3>
        <p className="company-text">{item.company}</p>
        <div className="desc-box">
          <p>{item.desc}</p>
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const [index, setIndex] = useState(0);

  const nextCard = () => setIndex((prev) => (prev + 1) % CardData.length);
  const prevCard = () =>
    setIndex((prev) => (prev - 1 + CardData.length) % CardData.length);

  return (
    <div className="experience-section" id="experience">
      {/* Animated Title Fly-in */}
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <u>Professional Experience</u>
      </motion.h2>

      {/* Animated Carousel Fly-in */}
      <motion.div
        className="carousel-3d-wrapper"
        initial={{ opacity: 0, scale: 0.8, y: 100 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <button className="nav-btn prev" onClick={prevCard}>
          &larr;
        </button>

        <div className="cards-stage">
          {CardData.map((item, i) => {
            const isCenter = i === index;
            const direction = i < index ? 'left' : 'right';
            const isVisible =
              Math.abs(i - index) <= 1 ||
              (index === 0 && i === CardData.length - 1) ||
              (index === CardData.length - 1 && i === 0);

            if (!isVisible) return null;

            return (
              <ExperienceCard
                key={item.id}
                item={item}
                isCenter={isCenter}
                direction={direction}
                onClick={() => setIndex(i)}
              />
            );
          })}
        </div>

        <button className="nav-btn next" onClick={nextCard}>
          &rarr;
        </button>
      </motion.div>
    </div>
  );
};

export default Experience;
