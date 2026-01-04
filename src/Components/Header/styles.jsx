import styled from 'styled-components';

export const NavContainer = styled.nav`
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: #49BBBD;
  color: white;
  padding: 8px 60px; 
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  .Logo {
    max-width: 70px;
    height: auto;
    cursor: pointer;
  }

  .NavMenu {
    display: flex;
    gap: 32px;
    align-items: center;
  }

  .NavItem {
    cursor: pointer;
    font-weight: 500;
    font-size: 16px;
    
    a {
      color: white;
      text-decoration: none;
      transition: opacity 0.3s ease;
      &:hover { opacity: 0.8; }
    }
  }

  .ButtonGroup {
    display: flex;
    gap: 12px;
    align-items: center;
  }

  .LoginButton {
    background-color: white;
    color: black;
    padding: 10px 30px;
    border-radius: 25px;
    font-weight: 500;
    text-decoration: none;
    transition: 0.3s;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    &:hover { background-color: #f0f0f0; transform: translateY(-2px); }
  }

  .SignUpButton {
    background-color: rgba(255, 255, 255, 0.3);
    color: white;
    padding: 10px 24px;
    border-radius: 25px;
    font-weight: 500;
    text-decoration: none;
    transition: 0.3s;
    &:hover { background-color: rgba(255, 255, 255, 0.5); transform: translateY(-2px); }
  }

  /* Responsive Queries */
  @media (max-width: 768px) {
    flex-direction: column;
    padding: 15px 10px;
    gap: 15px;
    .NavMenu { width: 100%; justify-content: center; gap: 15px; }
  }
`;