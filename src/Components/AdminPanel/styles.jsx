import styled, { keyframes } from 'styled-components';

// --- Animations ---
const fadeIn = keyframes`
  from { 
    opacity: 0; 
    transform: translateY(10px); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0px); }
`;

export const AdminContainer = styled.div`
  min-height: 100vh;
  background-color: #F8FAFC;
  font-family: 'Poppins', sans-serif;

  /* 4.1 Top Navigation Styling */
  .GlobalNav {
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
      gap: 10px; 
      cursor: pointer; 
    }

    .NavLogo { height: 45px; }

    .BrandText { 
      font-size: 22px; 
      color: white; 
      font-weight: 500;
      .Highlight { font-weight: 800; color: #ffe100; } 
    }
        
    .NavLinks { 
      display: flex; 
      list-style: none; 
      gap: 35px; 
      align-items: center;

      li { 
        color: rgba(255, 255, 255, 0.9); 
        cursor: pointer; 
        font-size: 15px; 
        font-weight: 500;
        transition: 0.3s;
        position: relative;

        &:hover, &.active { color: white; }

        &.active::after { 
          content: ''; 
          position: absolute; 
          bottom: -8px; 
          left: 0; 
          width: 100%; 
          height: 3px; 
          background: white; 
          border-radius: 10px; 
        }
      }
    }

    .LogoutBtn { 
      background: white; 
      color: black;
      border: none; 
      padding: 10px 24px; 
      border-radius: 32px; 
      font-weight: 600; 
      cursor: pointer; 
      transition: 0.3s;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transform: translateY(-2px);
      &:hover { transform: scale(1.02); } 
    }
  }

  /* Layout Containers */
  .MainWrapper { 
    max-width: 1350px; 
    margin: 40px auto; 
    padding: 0 30px; 
  }

  .ContentFade { animation: ${fadeIn} 0.5s ease forwards; }

  .SectionHeader { 
    margin-bottom: 30px; 
    h1 { font-size: 28px; color: #2F327D; margin-bottom: 5px; } 
    p { color: #696984; font-size: 15px; } 
  }

  .AdminFlexLayout {
    display: flex; 
    justify-content: space-between; 
    gap: 30px; 
    margin-bottom: 40px;
  }

  /* Cards & Forms */
  .GlassCard {
    background: white; 
    border-radius: 20px; 
    padding: 30px; 
    border: 1px solid #E2E8F0;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.02);

    h3 { font-size: 18px; margin-bottom: 25px; color: #2F327D; }
  }

  .FormSection { flex: 1; }

  .FormGrid {
    display: grid; 
    grid-template-columns: repeat(2, 1fr); 
    gap: 20px; 
    margin-bottom: 25px;
  }

  .InputField {
    display: flex; 
    flex-direction: column; 
    gap: 8px;

    label { font-size: 13px; font-weight: 600; color: #475569; }

    input, select {
      padding: 12px 15px; 
      border-radius: 10px; 
      border: 1.5px solid #E2E8F0;
      font-size: 14px; 
      transition: 0.3s;
      &:focus { border-color: #49BBBD; outline: none; background: #f0fdfa; }
    }
    input:disabled { background: #f8fafc; cursor: not-allowed; }
  }

  .ExternalHeroWrapper {
    flex: 0.35; 
    display: flex; 
    justify-content: center; 
    align-items: center;
    img { 
      width: 100%; 
      max-width: 300px; 
      animation: ${float} 5s ease-in-out infinite; 
    }
    @media (max-width: 1000px) { display: none; }
  }

  /* Buttons */
  .PrimaryButton { 
    background: #49BBBD; 
    color: white; 
    border: none; 
    padding: 12px 30px; 
    border-radius: 10px; 
    font-weight: 600; 
    cursor: pointer; 
    transition: 0.3s;
    &:hover { background: #3ba3a5; transform: translateY(-2px); }
    &.full { width: 100%; }
  }

  /* Table Styling */
  .TableSection {
    margin-top: 20px;
    overflow-x: auto;
    table {
      width: 100%;
      border-collapse: collapse;
      th { 
        text-align: left; 
        padding: 15px; 
        background: #F8FAFC; 
        color: #64748B; 
        font-size: 12px; 
        text-transform: uppercase; 
        letter-spacing: 0.5px;
      }
      td { 
        padding: 15px; 
        border-bottom: 1px solid #F1F5F9; 
        font-size: 14px; 
        color: #1E293B;
      }
      .Semibold { font-weight: 600; color: #2F327D; }
      .Badge { 
        background: #E6FFFA; 
        color: #0D9488; 
        padding: 4px 10px; 
        border-radius: 6px; 
        font-weight: 700; 
        font-size: 12px;
      }
    }
  }

  .EditActionBtn, .DeleteActionBtn {
    border: none;
    padding: 6px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
    margin-right: 8px;
    transition: 0.2s;
  }

  .EditActionBtn { background: #EEF2FF; color: #4F46E5; &:hover { background: #4F46E5; color: white; } }
  .DeleteActionBtn { background: #FFF1F2; color: #E11D48; &:hover { background: #E11D48; color: white; } }

  /* Pie Chart Styles */
  .PieChart {
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  }

  .PieInner {
    background: white;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    span { font-size: 22px; font-weight: 700; color: #2F327D; }
    small { font-size: 10px; color: #94A3B8; text-transform: uppercase; }
  }
`;

// --- 4.4 Modal Overlay Styling ---
export const ModalOverlay = styled.div`
  position: fixed; 
  top: 0; 
  left: 0; 
  width: 100%; 
  height: 100%; 
  background: rgba(15, 23, 42, 0.6); 
  backdrop-filter: blur(5px);
  display: flex; 
  justify-content: center; 
  align-items: center; 
  z-index: 2000;
  animation: ${fadeIn} 0.3s ease;

  .ConfirmModal { 
    background: white; 
    padding: 35px; 
    border-radius: 24px; 
    width: 90%;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);

    h2 { color: #2F327D; margin-bottom: 10px; }
    p { color: #64748B; font-size: 15px; margin-bottom: 25px; }

    .ModalActions { 
      display: flex; 
      gap: 12px; 
      justify-content: flex-end;

      button { 
        padding: 10px 24px; 
        border-radius: 10px; 
        border: none; 
        font-weight: 600; 
        cursor: pointer; 
        transition: 0.2s;
      }

      .CancelBtn { background: #F1F5F9; color: #64748B; &:hover { background: #E2E8F0; } }
      .ConfirmDeleteBtn { background: #E11D48; color: white; &:hover { background: #BE123C; } }
    }
  }
`;