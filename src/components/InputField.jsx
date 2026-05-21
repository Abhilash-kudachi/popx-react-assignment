function InputField({ label, type, placeholder }) {
  return (
    <div className="inputContainer">
      <label>{label}</label>

      <input
        type={type}
        placeholder={placeholder}
      />
    </div>
  );
}

export default InputField;