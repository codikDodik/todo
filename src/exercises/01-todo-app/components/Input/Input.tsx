import './style.scss';

interface InputProps {
  label: string;
  placeholder: string;
  name: string;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>
}

export const Input = ({ label, placeholder, name, value, onChange }: InputProps) => {
  return (
    <div className="input">
      <label htmlFor="">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};
