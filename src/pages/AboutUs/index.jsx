import React from 'react';
import AchievmentSection from "../../Components/AchievementsSection"; 
import Testimonials from "../../Components/Testimonials";
import ClassManagement from '../../Components/ClassManagement';

function AboutUs() {
  return (
    <div className="App">
        <AchievmentSection />
        <Testimonials />
        <ClassManagement />
    </div>
  );
  }

export default AboutUs;
