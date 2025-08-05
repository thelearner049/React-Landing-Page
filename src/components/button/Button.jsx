import "./Button.css";

export default function Button({ text, icon, isOutline }) {
  return (
    <button className={isOutline ? "outline-btn" : "primary-btn"}>
      {icon}
      {text}
    </button>
  );
}
