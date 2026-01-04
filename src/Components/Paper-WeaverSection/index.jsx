import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { PaperWeaverSection, Card, CardButton } from './styles';
import studentImg from '../../images/WhatIsPaperWeaver/Students.png';
import instructorImg from '../../images/WhatIsPaperWeaver/Instructors.png';

const WhatIsPaperWeaver = ({
  headingFirstPart = "What is ",
  headingSecondPart = "Paper Weaver?",
  description = "Paper Weaver automates the exam lifecycle by transforming your teaching materials into structured assessments. From generating diverse question sets to producing instant marking schemes, our platform handles the manual work so educators can deliver precise, syllabus-aligned exams in seconds.",
  instructorCardTitle = "FOR INSTITUTIONS",
  instructorButtonText = "Level up your institute",
  studentCardTitle = "FOR TEACHERS",
  studentButtonText = "Generate exams in seconds",
  onInstructorClick,
  onStudentClick
}) => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate();

  const handleInstructorClick = () => {
    setSelectedCard('instructor');
    if (onInstructorClick) onInstructorClick();
    navigate('/admin');
  };

  const handleStudentClick = () => {
    setSelectedCard('student');
    if (onStudentClick) onStudentClick();
    navigate('/teacher');
  };

  return (
    <PaperWeaverSection>
      <div className="Paper-WeaverHeading">
        <span className='What-is'>{headingFirstPart}</span>
        <span className='Paper-Weaver'>{headingSecondPart}</span>
      </div>
      <div className="Paper-WeaverDescription">
        {description}
      </div>

      <div className="CardsContainer">
        {/* Institution Card */}
        <Card
          style={{ 
            backgroundImage: `url(${instructorImg})`,
            transform: hoveredCard === 'instructor' ? 'scale(1.02)' : 'scale(1)',
            transition: 'transform 0.3s ease',
            opacity: selectedCard && selectedCard !== 'instructor' ? 0.8 : 1
          }}
          onMouseEnter={() => setHoveredCard('instructor')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="content">
            <h3>{instructorCardTitle}</h3>
            <CardButton onClick={handleInstructorClick}>
              {instructorButtonText}
            </CardButton>
          </div>
        </Card>

        {/* Teacher Card - Uses $primary */}
        <Card
          style={{ 
            backgroundImage: `url(${studentImg})`,
            transform: hoveredCard === 'student' ? 'scale(1.02)' : 'scale(1)',
            transition: 'transform 0.3s ease',
            opacity: selectedCard && selectedCard !== 'student' ? 0.8 : 1
          }}
          onMouseEnter={() => setHoveredCard('student')}
          onMouseLeave={() => setHoveredCard(null)}
        >
          <div className="content">
            <h3>{studentCardTitle}</h3>
            <CardButton $primary onClick={handleStudentClick}>
              {studentButtonText}
            </CardButton>
          </div>
        </Card>
      </div>
    </PaperWeaverSection>
  );
};

export default WhatIsPaperWeaver;