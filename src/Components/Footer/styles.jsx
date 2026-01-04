import styled from 'styled-components';

export const FooterSection = styled.footer`
  background-color: #252641;
  color: #ffffff;
  padding: 30px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 350px;
  justify-content: center;
  position: relative; /* Base for stacking */

.Container{
    max-width: 1200px;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.LogoSection{
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 60px;
}

.Logo{
    max-width: 70px;
    height: auto;
    padding: 0 5px 0 0;
    border-right: 1px solid;
}

.LogoText{
  display: flex;
  flex-direction: column;
  
  span {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    color: #ffffff;
  }
}

.NewsSection{
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  margin-bottom: 60px;
}

.NewsTitle{
    font-size: 16px;
    font-weight: 200;
    color: #b8b8c7;
    text-align: center;
    margin: 0;
}

.EmailForm{
  display: flex;
  gap: 15px;
  align-items: center;
}

.EmailInput{
    background: transparent;
    border: 1px solid #525270;
    border-radius: 50px;
    padding: 10px 18px;
    font-size: 14px;
    color: #ffffff;
    width: 250px;
    outline: none;
  
  &::placeholder {
    color: #8b8ba7;
  }
}

.SubscribeButton{
  background-color: #49BBBD;
  color: #ffffff;
  border: none;
  border-radius: 50px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background-color: #3aa8ab;
    transform: translateY(-2px);
  }
}

.LinksSection{
    margin-bottom: 10px;
}

.FooterLinks{
  display: flex;
  gap: 20px;
  align-items: center;
}

.FooterLink{
  color: #b8b8c7;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
  
  &:hover {
    color: #49BBBD;
  }
  
  &::after {
    content: '|';
    margin-left: 20px;
    color: #525270;
  }
  
  &:last-child::after {
    display: none;
  }
}

.Copyright{
  color: #8b8ba7;
  font-size: 14px;
  text-align: center;
}

/* --- MODAL STYLES ADDED HERE --- */

.ModalOverlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10000; /* High enough to stay above everything */
}

.ModalContent {
  background: #ffffff;
  color: #252641; /* Dark text for readability on white */
  padding: 40px;
  border-radius: 15px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.PolicyText {
  margin: 20px 0;
  text-align: left;
  line-height: 1.5;
  font-size: 14px;
  max-height: 250px;
  overflow-y: auto;
}

.PolicyFooter {
  display: flex;
  flex-direction: column;
  gap: 15px;
  align-items: flex-start;
  margin-top: 20px;
  border-top: 1px solid #eee;
  padding-top: 20px;
}

.AcceptButton {
  background-color: #49BBBD;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 10px 20px;
  cursor: pointer;
  width: 100%;
  font-weight: bold;

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
}
`;