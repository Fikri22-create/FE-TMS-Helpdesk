export default function SearchInput({ value, onChange, placeholder = 'Search...' }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="input-field w-full sm:w-72"
    />
  );
}
