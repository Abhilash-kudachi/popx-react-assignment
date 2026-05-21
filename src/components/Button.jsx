function Button({ text, bgColor, textColor, onClick }) {
  return (
    <button
      onClick={onClick}
      className="btn"
      style={{
        backgroundColor: bgColor,
        color: textColor,
      }}
    >
      {text}
    </button>
  );
}

export default Button;