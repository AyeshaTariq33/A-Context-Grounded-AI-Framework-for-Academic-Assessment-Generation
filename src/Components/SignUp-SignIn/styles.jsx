import styled from 'styled-components';

export const AuthWrapper = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 40px;
  background-color: #ffffff;
  font-family: 'Segoe UI', sans-serif;

  .Container {
    display: flex;
    width: 100%;
    max-width: 1100px;
    gap: 30px;
    @media (max-width: 900px) { flex-direction: column; }
  }

  .ImageSide {
    flex: 1.2;
    position: relative;
    border-radius: 40px;
    height: 650px;
    overflow: hidden;
    background: url(${props => props.$bgImage}) no-repeat center center;
    background-size: cover;

    &::after {
      content: '';
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: linear-gradient(transparent 60%, rgba(0,0,0,0.4));
    }
  }

  .ImageContent {
    position: absolute;
    bottom: 50px; left: 40px; z-index: 10; color: white;
    h2 { font-size: 28px; margin-bottom: 5px; }
    p { font-size: 14px; opacity: 0.8; }
  }

  .FormSide {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 40px;

    .Header {
      text-align: center;
      margin-bottom: 25px;
      h3 { font-size: 18px; color: #333; margin-bottom: 15px; }
    }

    .ToggleSwitch {
      display: inline-flex;
      background: #a2dbd6;
      padding: 5px;
      border-radius: 50px;
      button {
        border: none; padding: 10px 30px; border-radius: 50px;
        background: transparent; color: white; cursor: pointer;
        &.active { background: #4fb9b1; font-weight: bold; }
      }
    }

    .InputBox {
      margin-bottom: 15px;
      label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 8px; color: #333; }
      input {
        width: 100%; padding: 12px 20px; border-radius: 25px;
        border: 1.5px solid #a2dbd6; outline: none;
        &::placeholder { color: #ccc; }
        &:focus { border-color: #4fb9b1; }
      }
    }

    .ForgotLink {
        font-size: 13px;
        color: #4fb9b1;
        cursor: pointer;
        text-decoration: none;
        font-weight: 600;
        text-align: right;
        margin-bottom: 10px;
        &:hover { color: #3ea39b; text-decoration: underline; }
      }

      
    .FormFooter {
      display: flex;
      flex-direction: column;
      .CheckboxArea {
        display: flex; align-items: center; gap: 8px; margin: 10px 0;
        label { font-size: 13px; color: #666; cursor: pointer; }
        input { accent-color: #4fb9b1; cursor: pointer; }
      }
      .SubmitBtn {
        align-self: flex-end; background: #4fb9b1; color: white;
        border: none; padding: 12px 45px; border-radius: 25px;
        font-weight: bold; cursor: pointer; transition: 0.3s;
        &:hover { background: #3ea39b; }
      }
    }
  }
`;