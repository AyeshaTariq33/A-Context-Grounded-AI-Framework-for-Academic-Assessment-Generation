import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TeacherWrapper, Navbar, NavLinks, MainArea, 
  ProfileArea, ConfigFormCard, QuestionRow, 
  DifficultyRow, ChatBoxContainer, ActionFooter,
  PapersListContainer, PaperRow, // Existing imports
  // New Modal Imports
  ModalBackdrop, ExamModalContent, ModalHeader, ModalBody, ModalFooter 
} from './styles';

import logoImage from '../../images/Navbar/sec_logo.png'; 

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('create'); 
  const [showPreviewModal, setShowPreviewModal] = useState(false); // Modal state
  const [selectedPaperForPreview, setSelectedPaperForPreview] = useState(null); // Which paper to show

  // 1. Teacher Info State
  const [teacher] = useState(() => {
    const saved = localStorage.getItem('loggedTeacher');
    return saved ? JSON.parse(saved) : { name: "Ayesha", subject: "Science" };
  });

  // 2. Saved Papers (Different Classes & Subjects)
  const [savedPapers, setSavedPapers] = useState(() => {
    const saved = localStorage.getItem('generatedPapers');
    if (saved) return JSON.parse(saved);

    return [
      { id: 101, title: "9th Class Chemistry - Ch 1 & 2", date: "15 Jan, 2026", difficulty: "Medium", totalMarks: 50, class: "9th Class", subject: "Chemistry" },
      { id: 102, title: "10th Class Mathematics - Full Book", date: "20 Dec, 2025", difficulty: "Difficult", totalMarks: 75, class: "10th Class", subject: "Mathematics" },
      { id: 103, title: "11th Class Physics - Kinematics", date: "10 Nov, 2025", difficulty: "Easy", totalMarks: 30, class: "11th Class", subject: "Physics" },
      { id: 104, title: "12th Class Chemistry - Organic", date: "05 Nov, 2025", difficulty: "Difficult", totalMarks: 60, class: "12th Class", subject: "Chemistry" },
      { id: 105, title: "9th Class Physics - Final Mock", date: "28 Oct, 2025", difficulty: "Medium", totalMarks: 100, class: "9th Class", subject: "Physics" }
    ];
  });

  // 3. Form States
  const [configType, setConfigType] = useState('Topic Wise');
  const [questions, setQuestions] = useState({
    mcq: { active: true, qty: 10, marks: 1 },
    short: { active: true, qty: 5, marks: 2 },
    long: { active: false, qty: 2, marks: 5 }
  });
  const [difficulty, setDifficulty] = useState('Medium');

  // 4. Action Handlers
  const handleGenerate = () => {
    const newPaper = {
      id: Date.now(),
      title: `${configType} - ${teacher.subject} Exam`,
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      difficulty: difficulty,
      totalMarks: (questions.mcq.qty * questions.mcq.marks) + 
                  (questions.short.qty * questions.short.marks) +
                  (questions.long.active ? questions.long.qty * questions.long.marks : 0),
      class: "9th Class", // Dummy class for new paper
      subject: teacher.subject // Use teacher's subject
    };

    const updatedPapers = [newPaper, ...savedPapers];
    setSavedPapers(updatedPapers);
    localStorage.setItem('generatedPapers', JSON.stringify(updatedPapers));
    alert("Exam Paper Generated Successfully! ✨");
    setActiveTab('past'); 
  };

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this paper?")) {
      const filtered = savedPapers.filter(p => p.id !== id);
      setSavedPapers(filtered);
      localStorage.setItem('generatedPapers', JSON.stringify(filtered));
    }
  };

  const handlePreview = (paper) => {
    setSelectedPaperForPreview(paper);
    setShowPreviewModal(true);
  };

  const closePreviewModal = () => {
    setShowPreviewModal(false);
    setSelectedPaperForPreview(null);
  };

  return (
    <TeacherWrapper>
      <Navbar>
        <div className="NavInner">
          <div className="Brand" onClick={() => setActiveTab('create')} style={{ cursor: 'pointer' }}>
            <img src={logoImage} alt="Logo" className="NavLogo" />
            <div className="BrandText">Paper<span className="Highlight">Weaver</span></div>
          </div>
          
          <NavLinks>
            <li className={activeTab === 'create' ? 'active' : ''} onClick={() => setActiveTab('create')}>Create Paper</li>
            <li className={activeTab === 'past' ? 'active' : ''} onClick={() => setActiveTab('past')}>Past Papers</li>
          </NavLinks>

          <ProfileArea>
            <div className="TeacherMeta">
              <span className="Name">{teacher.name}</span>
              <span className="Subject">{teacher.subject}</span>
            </div>
            <div className="Avatar">{teacher.name.charAt(0)}</div>
            <button className="LogoutBtn" onClick={() => navigate('/')}>Logout</button>
          </ProfileArea>
        </div>
      </Navbar>

      <MainArea>
        {activeTab === 'create' ? (
          <ConfigFormCard>
            <div className="FormHeader">
              <h2>Paper Configuration</h2>
              <p>Define your requirements to generate a high-quality exam paper.</p>
            </div>

            <div className="SectionTitle">Select Mode</div>
            <div className="ConfigTypeSection">
              {['Topic Wise', 'Chapter Wise', 'Half Book', 'Full Book'].map((mode) => (
                <label key={mode} className="RadioLabel">
                  <input type="radio" name="configMode" checked={configType === mode} onChange={() => setConfigType(mode)} />
                  {mode}
                </label>
              ))}
            </div>

            <div className="DropdownGroup">
              <div className="SelectWrapper">
                <label>Subject</label>
                <select defaultValue={teacher.subject}>
                  <option>Physics</option><option>Chemistry</option><option>Mathematics</option>
                </select>
              </div>
              <div className="SelectWrapper">
                <label>Class Level</label>
                <select>
                  <option>9th Class</option><option>10th Class</option>
                  <option>11th Class</option><option>12th Class</option>
                </select>
              </div>
            </div>

            <div className="SectionTitle">Question Selection</div>
            {['mcq', 'short', 'long'].map((type) => (
              <QuestionRow key={type} isActive={questions[type].active}>
                <div className="CheckLabel">
                  <input 
                    type="checkbox" 
                    checked={questions[type].active} 
                    onChange={() => setQuestions(prev => ({
                      ...prev, [type]: { ...prev[type], active: !prev[type].active }
                    }))}
                  />
                  <span>{type.toUpperCase()}s</span>
                </div>
                <div className="Inputs">
                  <input 
                    type="number" 
                    value={questions[type].qty} 
                    onChange={(e) => setQuestions(prev => ({
                        ...prev, [type]: { ...prev[type], qty: parseInt(e.target.value) || 0 }
                    }))}
                    disabled={!questions[type].active} 
                  />
                  <input type="number" value={questions[type].marks} readOnly />
                </div>
              </QuestionRow>
            ))}

            <div className="SectionTitle">Difficulty Level</div>
            <DifficultyRow>
              {['Difficult', 'Medium', 'Easy'].map((level) => (
                <label key={level} className={`DiffLabel ${difficulty === level ? 'active' : ''}`}>
                  <input type="radio" name="difficulty" checked={difficulty === level} onChange={() => setDifficulty(level)} />
                  {level}
                </label>
              ))}
            </DifficultyRow>

            <div className="SectionTitle">AI Instructions</div>
            <ChatBoxContainer>
              <textarea placeholder="e.g. Include conceptual questions only..." />
            </ChatBoxContainer>

            <ActionFooter>
              <button className="GenerateBtn" onClick={handleGenerate}>Generate Exam ✨</button>
              <div className="DownloadGroup">
                <span>Direct Download:</span>
                <button className="dl-btn pdf">PDF</button>
                <button className="dl-btn word">Word</button>
              </div>
            </ActionFooter>
          </ConfigFormCard>
        ) : (
          <div style={{ animation: 'fadeIn 0.5s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
              <h2 style={{ color: '#2F327D', fontSize: '24px' }}>Past Papers History</h2>
            </div>

            <PapersListContainer>
              <div className="ListHeader">
                <span>Document Name</span>
                <span>Date Created</span>
                <span>Marks</span>
                <span>Level</span>
                <span style={{ textAlign: 'right' }}>Actions</span>
              </div>

              {savedPapers.map(paper => (
                <PaperRow key={paper.id}>
                  <div className="DocInfo">
                    <span className="Title">{paper.title}</span>
                  </div>
                  <div className="Date">{paper.date}</div>
                  <div className="Marks">{paper.totalMarks} pts</div>
                  <div>
                    <span className={`Badge ${paper.difficulty.toLowerCase()}`}>{paper.difficulty}</span>
                  </div>
                  <div className="Actions">
                    <button className="btn-preview" onClick={() => handlePreview(paper)}>Preview</button>
                    <button className="btn-delete" onClick={() => handleDelete(paper.id)}>Delete</button>
                  </div>
                </PaperRow>
              ))}
            </PapersListContainer>
          </div>
        )}
      </MainArea>

      {/* Exam Preview Modal */}
      {showPreviewModal && selectedPaperForPreview && (
        <ModalBackdrop onClick={closePreviewModal}>
          <ExamModalContent onClick={e => e.stopPropagation()}>
            <ModalHeader>
              <div classNameLeft>
                <h3>{selectedPaperForPreview.title}</h3>
                <p><strong>Subject:</strong> {selectedPaperForPreview.subject} | <strong>Class:</strong> {selectedPaperForPreview.class}</p>
                <p><strong>Total Marks:</strong> {selectedPaperForPreview.totalMarks} | <strong>Difficulty:</strong> {selectedPaperForPreview.difficulty}</p>
              </div>
              <button onClick={closePreviewModal}>&times;</button>
            </ModalHeader>
            <ModalBody>
              {/* Dummy Exam Content */}
              <div className="institute-header">
                <h2>Punjab Education Board</h2>
                <h3>{selectedPaperForPreview.subject} Examination ({selectedPaperForPreview.class})</h3>
                <p>Time Allowed: 2 Hours | Max Marks: {selectedPaperForPreview.totalMarks}</p>
                <hr/>
              </div>

              <div className="section">
                <h4>Section A: Multiple Choice Questions ({Math.floor(selectedPaperForPreview.totalMarks * 0.2)} Marks)</h4>
                <ol>
                  <li>What is the chemical symbol for water? (a) H2O2 (b) H2O (c) CO2 (d) O2</li>
                  <li>Which planet is known as the Red Planet? (a) Earth (b) Mars (c) Jupiter (d) Venus</li>
                  <li>Calculate 2 + 2 = ? (a) 3 (b) 4 (c) 5 (d) 6</li>
                  <li>The force that pulls objects towards the center of the Earth is called: (a) Friction (b) Gravity (c) Tension (d) Magnetic force</li>
                </ol>
              </div>

              <div className="section">
                <h4>Section B: Short Answer Questions ({Math.floor(selectedPaperForPreview.totalMarks * 0.4)} Marks)</h4>
                <ol>
                  <li>Define photosynthesis in your own words.</li>
                  <li>Explain Newton's First Law of Motion with an example.</li>
                  <li>What is the main function of the heart in the human body?</li>
                  <li>Briefly describe the water cycle.</li>
                </ol>
              </div>

              <div className="section">
                <h4>Section C: Long Answer Questions ({Math.floor(selectedPaperForPreview.totalMarks * 0.4)} Marks)</h4>
                <ol>
                  <li>Describe the structure of an atom and its subatomic particles.</li>
                  <li>Explain the process of respiration in plants and animals.</li>
                </ol>
              </div>

            </ModalBody>
            <ModalFooter>
              <button onClick={closePreviewModal}>Close</button>
              <button className="print-btn">Print</button>
            </ModalFooter>
          </ExamModalContent>
        </ModalBackdrop>
      )}
    </TeacherWrapper>
  );
};

export default TeacherDashboard;