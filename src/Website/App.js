import React, { useEffect } from 'react';
import Cover from '../Cover/cover';
import AboutMe from '../AboutMe/about_me';
import Experience from '../Experience/experience';
import Projects from '../Projects/projects';
import NavBar from '../NavBar/nav_bar';
import './App.css'; 

function App() {
  useEffect(() => {
    window.scrollTo(0, 0); 
  }, []); 
  
  return (
    <div className="app-container">
      <NavBar />
      <Cover />
      <AboutMe />
      <Experience />
      <Projects />
    </div>
  );
}

export default App;