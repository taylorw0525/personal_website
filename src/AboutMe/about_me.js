import React from 'react';
import { motion } from 'framer-motion'; //
import './about_me.css';
import Profile from './ProfilePic/profile';

const AboutMe = () => {
  return (
    <section className="about-me-section" id="about">
      {/* Title animation */}
      <motion.h2
        className="top-section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <u>About Me</u>
      </motion.h2>

      <div className="about-layout-container">
        {/* Card flying in from the left */}
        <motion.div
          className="about-card"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="about-title">Hi! I'm Taylor.</h2>
          <div className="about-description">
            <p>
              I'm a Software Developer dedicated to building user-friendly
              applications. I specialize in turning complex ideas into
              intuitive, thoughtful designs.
            </p>
            <p style={{ marginTop: '20px' }}>
              I believe technology should do more than just work—it should feel
              good to use. Whether I'm solving technical problems or designing a
              seamless interface, I'm driven by a passion to create, learn, and
              bring impactful ideas to life.
            </p>
          </div>
        </motion.div>

        {/* Profile image flying in from the right */}
        <motion.div
          className="profile-side"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          <Profile />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;
