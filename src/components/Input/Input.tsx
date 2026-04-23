import './style.scss';

interface InputProps {
  label: string;
  placeholder: string;
  name: string;
}

export const Input = ({ label, placeholder, name }: InputProps) => {
  return (
    <div className="input">
      <label htmlFor="">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        name={name}
      />
    </div>
  );
};
