import './LoadingAnimation.css';

export default function LoadingAnimation({ text = 'Analyzing...' }) {
  return (
    <div className="loading-overlay">
      <div className="loading-dots">
        <div className="loading-dot" />
        <div className="loading-dot" />
        <div className="loading-dot" />
      </div>
      <p className="loading-text">{text}</p>
    </div>
  );
}
