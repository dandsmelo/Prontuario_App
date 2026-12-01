import './style.css';
import { MdOutlineEmail } from 'react-icons/md';
import { FiUser } from 'react-icons/fi';

interface Props {
  labelText: string;
  value: string;
  name?: string;
  type: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function Input(props: Props) {
  const { labelText, value, name, type, onChange } = props;

  return (
    <div className="auth-input">
      <div className="auth-content">
        <div className="auth-icon">
          {name === 'name' ? <FiUser style={{ fill: 'none' }} /> : <MdOutlineEmail />}
        </div>
        <label>{labelText}</label>
      </div>
      <input type={type} value={value} name={name} onChange={onChange} required />
    </div>
  );
}
