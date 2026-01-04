import styled, { keyframes } from 'styled-components';

// --- Animations ---
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const TeacherWrapper = styled.div`
  min-height: 100vh;
  background-color: #F8FAFC;
  font-family: 'Poppins', sans-serif;
  animation: ${fadeIn} 0.5s ease-out;
`;

// --- Navbar Section ---
export const Navbar = styled.nav`
  background: #49BBBD; 
  height: 80px;
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);

  .NavInner { 
    width: 90%; 
    max-width: 1400px; 
    margin: 0 auto; 
    display: flex; 
    justify-content: space-between; 
    align-items: center; 
  }

  .Brand { 
    display: flex; 
    align-items: center; 
    gap: 12px; 
    cursor: pointer; 
  }

  .NavLogo { 
    height: 45px; 
  }

  .BrandText { 
    font-size: 22px; 
    color: white; 
    font-weight: 500; 
    
    .Highlight { 
      font-weight: 800; 
      color: #ffe100; 
    }
  }
`;

export const NavLinks = styled.ul`
  display: flex; 
  list-style: none; 
  gap: 35px; 
  margin: 0;

  li { 
    color: rgba(255, 255, 255, 0.9); 
    cursor: pointer; 
    font-size: 15px; 
    font-weight: 500; 
    transition: 0.3s;

    &.active { 
      color: white; 
      font-weight: 700; 
      border-bottom: 3px solid white; 
      padding-bottom: 5px; 
    }
  }
`;

export const ProfileArea = styled.div`
  display: flex; 
  align-items: center; 
  gap: 20px;

  .TeacherMeta { 
    text-align: right; 
    color: white; 

    .Name { 
      display: block; 
      font-weight: 700; 
      font-size: 14px; 
    } 

    .Subject { 
      font-size: 11px; 
      opacity: 0.8; 
    } 
  }

  .Avatar { 
    width: 40px; 
    height: 40px; 
    background: white; 
    color: #49BBBD; 
    border-radius: 50%; 
    display: flex; 
    align-items: center; 
    justify-content: center; 
    font-weight: 800; 
  }

  .LogoutBtn { 
    background: white; 
    color: #2F327D; 
    border: none; 
    padding: 10px 24px; 
    border-radius: 32px; 
    font-weight: 600; 
    cursor: pointer; 
  }
`;

// --- Main Layout ---
export const MainArea = styled.main` 
  padding: 50px 20px; 
  max-width: 1200px; 
  margin: 0 auto;
`;

// --- Configuration Form ---
export const ConfigFormCard = styled.div`
  background: white; 
  max-width: 900px; 
  margin: 0 auto; 
  padding: 45px; 
  border-radius: 28px; 
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.04); 
  border: 1px solid #edf2f7;

  .FormHeader { 
    margin-bottom: 30px; 
    h2 { color: #2F327D; margin: 0; } 
    p { color: #696984; } 
  }

  .SectionTitle { 
    font-size: 13px; 
    font-weight: 700; 
    color: #2F327D; 
    text-transform: uppercase; 
    margin: 35px 0 15px 0; 
    border-bottom: 1px solid #eee; 
    padding-bottom: 10px; 
  }

  .ConfigTypeSection { 
    display: flex; 
    gap: 20px; 
    background: #F8FAFC; 
    padding: 15px; 
    border-radius: 12px; 
  }

  .RadioLabel { 
    display: flex; 
    align-items: center; 
    gap: 8px; 
    font-size: 14px; 
    font-weight: 600; 
    cursor: pointer;
  }

  .DropdownGroup { 
    display: grid; 
    grid-template-columns: 1fr 1fr; 
    gap: 20px; 
    margin-top: 20px; 
  }

  .SelectWrapper { 
    display: flex; 
    flex-direction: column; 
    gap: 8px; 
    label { font-size: 13px; font-weight: 600; color: #2F327D; } 
    select { 
      padding: 12px; 
      border-radius: 10px; 
      border: 1.5px solid #E2E8F0; 
      outline: none; 
    } 
  }
`;

export const QuestionRow = styled.div`
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  padding: 15px 0; 
  border-bottom: 1px solid #f1f5f9; 
  opacity: ${props => props.isActive ? '1' : '0.4'};

  .CheckLabel { 
    display: flex; 
    align-items: center; 
    gap: 10px; 
    font-weight: 600; 
    color: #2F327D; 
  }

  .Inputs { 
    display: flex; 
    gap: 10px; 
    input { 
      width: 80px; 
      padding: 8px; 
      border-radius: 8px; 
      border: 1px solid #E2E8F0; 
      text-align: center; 
    } 
  }
`;

export const DifficultyRow = styled.div`
  display: flex; 
  gap: 15px;

  .DiffLabel { 
    flex: 1; 
    text-align: center; 
    padding: 15px; 
    border-radius: 12px; 
    border: 2px solid #E2E8F0; 
    cursor: pointer; 
    font-weight: 700;
    
    input { display: none; }
    &.active { 
      background: #49BBBD; 
      color: white; 
      border-color: #49BBBD; 
    }
  }
`;

export const ChatBoxContainer = styled.div`
  textarea { 
    width: 100%; 
    height: 100px; 
    padding: 15px; 
    border-radius: 15px; 
    border: 1.5px solid #E2E8F0; 
    outline: none; 
    resize: vertical;
  }
`;

export const ActionFooter = styled.div`
  display: flex; 
  align-items: center; 
  justify-content: space-between; 
  margin-top: 40px; 
  padding-top: 30px; 
  border-top: 2px solid #F1F5F9;

  .GenerateBtn {
    background: #49BBBD; 
    color: white; 
    border: none; 
    padding: 15px 40px; 
    border-radius: 12px; 
    font-size: 16px; 
    font-weight: 700; 
    cursor: pointer;
    transition: 0.2s;
    &:hover { opacity: 0.9; transform: translateY(-2px); }
  }

  .DownloadGroup {
    display: flex; 
    align-items: center; 
    gap: 12px;
    
    span { 
      font-size: 13px; 
      font-weight: 600; 
      color: #64748B; 
    }

    .dl-btn {
      padding: 10px 20px;
      border-radius: 10px;
      border: none;
      font-weight: 700;
      cursor: pointer;
      color: white;
      transition: 0.2s;

      &.pdf { background: #49BBBD; }
      &.word { background: #49BBBD; }
      &:hover { opacity: 0.8; transform: translateY(-1px); }
    }
  }
`;

// --- Professional List Section ---
export const PapersListContainer = styled.div`
  background: white; 
  border-radius: 20px; 
  border: 1px solid #edf2f7; 
  overflow: hidden;

  .ListHeader {
    background: #F8FAFC; 
    padding: 15px 30px; 
    display: grid;
    grid-template-columns: 2.5fr 1fr 1fr 1fr 1.5fr;
    color: #64748B; 
    font-size: 13px; 
    font-weight: 700; 
    text-transform: uppercase; 
    border-bottom: 1px solid #edf2f7;
  }
`;

export const PaperRow = styled.div`
  display: grid; 
  grid-template-columns: 2.5fr 1fr 1fr 1fr 1.5fr; 
  align-items: center;
  padding: 18px 30px; 
  border-bottom: 1px solid #f1f5f9;
  
  &:hover { background-color: #f9fafb; }
  
  .DocInfo { 
    .Title { 
      color: #2F327D; 
      font-weight: 600; 
      font-size: 15px; 
    } 
  }

  .Date, .Marks { color: #64748B; font-size: 14px; }

  .Badge {
    padding: 4px 12px; 
    border-radius: 20px; 
    font-size: 11px; 
    font-weight: 700;
    text-align: center;
    width: fit-content;

    &.easy { background: #DCFCE7; color: #166534; }
    &.medium { background: #FEF3C7; color: #92400E; }
    &.difficult { background: #FEE2E2; color: #991B1B; }
  }

  .Actions {
    display: flex; 
    gap: 10px; 
    justify-content: flex-end;

    button {
      padding: 7px 15px; 
      border-radius: 8px; 
      font-size: 13px; 
      font-weight: 600; 
      cursor: pointer; 
      border: none;
      transition: 0.2s;

      &.btn-preview { 
        background: #49BBBD; 
        color: white; 
        &:hover { background: #3ba0a1; }
      }

      &.btn-delete { 
        background: transparent; 
        color: #EF4444; 
        border: 1px solid #FEE2E2; 
        &:hover { background: #FEE2E2; }
      }
    }
  }
`;

// --- Exam Preview Modal Styles ---
export const ModalBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  backdrop-filter: blur(4px);
`;

export const ExamModalContent = styled.div`
  background: white;
  width: 90%;
  max-width: 850px;
  max-height: 90vh;
  border-radius: 20px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 50px rgba(0,0,0,0.3);
`;

export const ModalHeader = styled.div`
  padding: 20px 30px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;

  h3 { margin: 0; color: #49BBBD; }
  p { margin: 5px 0 0; font-size: 13px; color: #64748b; }

  button {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: #64748b;
    &:hover { color: #ef4444; }
  }
`;

export const ModalBody = styled.div`
  padding: 40px;
  overflow-y: auto;
  font-family: 'Times New Roman', Times, serif; 

  .institute-header {
    text-align: center;
    border-bottom: 2px solid #333;
    margin-bottom: 30px;
    padding-bottom: 10px;

    h2 { margin: 0; text-transform: uppercase; letter-spacing: 2px; }
    h3 { margin: 5px 0; color: #444; }
    p { font-weight: bold; margin: 10px 0; }
  }

  .section {
    margin-bottom: 30px;
    h4 {
      background: #f1f5f9;
      padding: 5px 10px;
      border-left: 5px solid #49BBBD;
      margin-bottom: 15px;
    }
    ol {
      li { margin-bottom: 15px; font-size: 16px; }
    }
  }
`;

export const ModalFooter = styled.div`
  padding: 20px 30px;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: flex-end;
  gap: 15px;

  button {
    padding: 10px 25px;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid #e2e8f0;
    
    &.print-btn {
      background: #49BBBD;
      color: white;
      border: none;
      &:hover { background: #49BBBD; }
    }
  }
`;