import React from 'react';
import './cover.css';
import Typewriter from 'typewriter-effect';

function Cover() {
  return (
    <section className="cover-section" id="home">
      {/* --- WAVES --- */}
      <div className="wave-container">
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* --- TAYLOR WEBB --- */}
      <div className="content-wrapper">
        <div className="text-content">
          <h1 className="name-display">Taylor Webb</h1>

          {/* --- SUBTITLE/TYPEWRITER --- */}
          <div className="subtitle">
            <Typewriter
              options={{
                strings: [
                  'Software Developer',
                  'IT Specialist',
                  'Problem Solver',
                  'Creative Designer',
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </div>

          {/* --- BUTTONS --- */}
          <div className="button-group">
            <a href="mailto:twebb25.business@gmail.com" className="contact-btn">
              Contact
            </a>
            <a href="/TaylorWebb_Resume.pdf" className="contact-btn">
              Resume
            </a>
            <a
              href="https://www.linkedin.com/in/taylorw0525"
              className="contact-btn"
            >
              LinkedIn
            </a>
            <a href="https://github.com/taylorw0525" className="contact-btn">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cover;
