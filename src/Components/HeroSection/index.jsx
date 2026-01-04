import React, { useState } from 'react';
import heroGirl from '../../images/Hero/hero-girl.png';
import calender from '../../images/Hero/calender.png';
import logistics from '../../images/Hero/Logistics.png';
import classTeacher from '../../images/Hero/class-teacher.png';
import admissionStatus from '../../images/Hero/Mail.png';

import {HeroContainer} from './styles';

const HeroSection = ({ 
  title = "Elevate", 
  highlightText = "Your Assessment Process with Intelligence",
  description = "Paper Weaver uses advanced AI to transform your educational materials into high-quality, customized exams in seconds. Save time, ensure accuracy, and focus on what matters most—teaching.",
  studentCount = "250k",
  studentCountLabel = "Assisted Student",
  className = "User Experience Class",
  classTime = "Today at 12.00 PM",
  congratsTitle = "Congratulations",
  congratsMessage = "Your Succeeded"
}) => {
  const [showCongrats] = useState(true);



  return (
    <HeroContainer>
        <div className="HeroContent">
          <h2><span>{title}</span> {highlightText}</h2>
          <p>{description}</p>
        </div>

        <div className="HeroImages">
            <div className="HeroGirl">
              <img src={heroGirl} alt='Hero'/>
            </div>
            <div className="AssistedStudentsCount">
              <img src={calender} alt='Calendar'/> 
              <div className="content">
                <h4>{studentCount}</h4>
                <p>{studentCountLabel}</p>
              </div>
            </div>
            <div className="Logistics">
              <img src={logistics} alt='Logistics'/>
            </div>
            <div className="ClassSchedule">
                <div className="top-section">
                    <img src={classTeacher} alt='Teacher'/> 
                    <div className="content">
                        <h4>{className}</h4>
                        <p>{classTime}</p>
                    </div>
                </div>
            </div>
            {showCongrats && (
              <div className="AdmissionStatus">
                <img src={admissionStatus} alt='Mail'/> 
                <div className="content">
                  <h4>{congratsTitle}</h4>
                  <p>{congratsMessage}</p>
                </div>
              </div>
            )}
        </div>
    </HeroContainer>
  );
};

export default HeroSection;