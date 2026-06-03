export default function Input({ name, value, onChange }) {
  return (
    <input
      name={name}
      value={value || ""}
      onChange={onChange}
      autoComplete="off"
    />
  );
}
