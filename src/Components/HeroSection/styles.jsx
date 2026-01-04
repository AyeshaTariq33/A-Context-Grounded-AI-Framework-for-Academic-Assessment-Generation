import styled from 'styled-components';

export const HeroContainer = styled.div`
  background-color: #49BBBD;
  padding: 0 5%;
  border-bottom-left-radius: 80% 130px;
  border-bottom-right-radius: 80% 130px;
  margin-bottom: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 150px;
  overflow: hidden; 
  position: relative;
  margin-top: -50px;
  min-height: 90vh;

  .HeroContent {
    max-width: 560px;
    color: white;
    z-index: 2;
    
    h2 {
      font-size: 42px;
      line-height: 50px;
      margin-bottom: 40px;
      
      span {
        color: #ffe100e6;
      }
    }
    
    p {
      font-size: 18px;
      line-height: 22px;
      font-weight: 300;
      margin-bottom: 30px;
    }
  }

  .HeroImages {
    position: relative;
    display: flex;
    justify-content: center;
    flex: 1;
  }
    
  .HeroGirl {
    position: relative;
    z-index: 1;
    
    img {
      max-width: 450px;
      width: 100%;
      height: auto;
      display: block;
    }
  }

  .AssistedStudentsCount {
    position: absolute;
    top: 35%;
    left: -15%;
    background: rgba(255, 255, 255, 0.6); 
    backdrop-filter: blur(10px);
    padding: 10px 15px;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    display: flex;
    align-items: center;
    gap: 10px;
    z-index: 3;
    
    img {
      width: 35px;
      height: 35px;
      border-radius: 7px;
    }
  }

  .Logistics {
    position: absolute;
    top: 15%;
    right: 5%;
    z-index: 3;
    background: rgba(255, 255, 255, 0.6); 
    backdrop-filter: blur(10px);
    padding: 10px 15px;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    display: flex;
    align-items: center;
    gap: 10px;
    
    img {
      width: 35px;
      height: 35px;
      border-radius: 7px;
    }
  }

  .ClassSchedule {
    position: absolute;
    bottom: 15%;
    left: -15%;
    background: rgba(255, 255, 255, 0.7); 
    backdrop-filter: blur(10px);
    padding: 15px;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    z-index: 3;
  }

  .AdmissionStatus {
    position: absolute;
    top: 55%;
    right: -5%;
    background: rgba(255, 255, 255, 0.7); 
    backdrop-filter: blur(10px);
    padding: 10px 15px;
    border-radius: 12px;
    z-index: 3;
  }

  
  /* --- MEDIA QUERIES SEQUENCE --- */

  @media (max-width: 1200px) {
    gap: 80px;
    padding: 0 3%;
  }

  @media (max-width: 1024px) {
    gap: 50px;
    border-bottom-left-radius: 60% 100px;
    border-bottom-right-radius: 60% 100px;

    .HeroContent h2 {
      font-size: 36px;
      line-height: 44px;
    }

    .HeroGirl img {
      max-width: 380px;
    }
  }

  @media (max-width: 768px) {
    flex-direction: column; 
    text-align: center;
    padding: 120px 20px 80px; 
    margin-top: 0;
    gap: 0; 
    border-bottom-left-radius: 40% 60px;
    border-bottom-right-radius: 40% 60px;

    .HeroContent {
      max-width: 100%;
      align-self: center;
    }

    .HeroImages, 
    .HeroGirl, 
    .AssistedStudentsCount, 
    .ClassSchedule, 
    .AdmissionStatus, 
    .Logistics {
      display: none !important; 
    }

    .HeroButtonsContainer {
      justify-content: center;
    }
  }

  @media (max-width: 480px) {
    padding-top: 100px;

    .HeroContent h2 {
      font-size: 28px;
      line-height: 34px;
      margin-bottom: 20px;
    }

    .HeroContent p {
      font-size: 16px;
      line-height: 24px;
    }

    .JoinForFreeButton {
      width: 100%; 
      padding: 12px 20px;
    }
  }

`;
