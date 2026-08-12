import { css } from 'lit';

export const authStyles = css`
  :host {
    display: block;
    min-height: 100vh;
    color: #16201b;
    font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
    background:
      radial-gradient(circle at 8% 12%, rgba(238, 99, 82, 0.16), transparent 28rem),
      linear-gradient(135deg, #fbf7ef 0%, #e8f0e7 52%, #d8e6e0 100%);
  }

  .shell {
    width: min(1120px, calc(100% - 32px));
    min-height: 100vh;
    margin: 0 auto;
    display: grid;
    grid-template-columns: minmax(280px, 0.9fr) minmax(320px, 440px);
    gap: 56px;
    align-items: center;
    padding: 48px 0;
  }

  .brand {
    display: grid;
    gap: 22px;
  }

  .mark {
    width: 54px;
    height: 54px;
    border-radius: 8px;
    display: grid;
    place-items: center;
    background: #123c35;
    color: #f7d36b;
    font-weight: 700;
    letter-spacing: 0;
  }

  h1,
  h2,
  p {
    margin: 0;
  }

  h1 {
    max-width: 11ch;
    font-size: clamp(3rem, 8vw, 5.75rem);
    line-height: 0.92;
    letter-spacing: 0;
  }

  .lede {
    max-width: 52ch;
    color: #4d5a54;
    font-size: 1.05rem;
    line-height: 1.7;
  }

  .panel {
    border: 1px solid rgba(18, 60, 53, 0.14);
    border-radius: 8px;
    background: rgba(255, 252, 246, 0.88);
    box-shadow: 0 24px 70px rgba(22, 32, 27, 0.13);
    padding: 30px;
    backdrop-filter: blur(12px);
  }

  form,
  .stack {
    display: grid;
    gap: 16px;
  }

  label {
    display: grid;
    gap: 7px;
    color: #33443b;
    font-size: 0.92rem;
    font-weight: 650;
  }

  input {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #c7d2cb;
    border-radius: 6px;
    background: #fffdf8;
    color: #16201b;
    font: inherit;
    padding: 12px 13px;
    outline: none;
  }

  input:focus {
    border-color: #176b5b;
    box-shadow: 0 0 0 3px rgba(23, 107, 91, 0.15);
  }

  button,
  .button-link {
    min-height: 44px;
    border: 0;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: #123c35;
    color: #fffaf0;
    cursor: pointer;
    font: inherit;
    font-weight: 750;
    text-decoration: none;
    padding: 0 16px;
  }

  button.secondary,
  .button-link.secondary {
    border: 1px solid #c7d2cb;
    background: transparent;
    color: #123c35;
  }

  button:disabled {
    cursor: progress;
    opacity: 0.7;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
  }

  a {
    color: #9d3f31;
    font-weight: 700;
  }

  .message {
    border-radius: 6px;
    padding: 12px;
    background: #edf6ef;
    color: #194c36;
    line-height: 1.5;
  }

  .error {
    background: #fff0ed;
    color: #8e2d22;
  }

  .meta {
    color: #68756f;
    font-size: 0.9rem;
  }

  @media (max-width: 760px) {
    .shell {
      grid-template-columns: 1fr;
      gap: 30px;
      padding: 32px 0;
    }

    h1 {
      font-size: clamp(2.5rem, 18vw, 4.25rem);
    }

    .panel {
      padding: 22px;
    }
  }
`;
