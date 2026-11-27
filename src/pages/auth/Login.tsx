import { Link, useNavigate } from 'react-router-dom';
import '../../assets/css/login.css';
import ImagemLogin from '../../assets/images/loginImg_sem_fundo.png';
import { useState } from 'react';
import Input from './components/Input/Input';
import PasswordInput from './components/PasswordInput/PasswordInput';
import { useAlert } from '../../components/Alert/AlertContext';
import { useDoctor } from '../../hooks/useDoctor';
import Button from '../../components/Button/Button';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { loginDoctor } = useDoctor();
  const { error: showError } = useAlert();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email || !password) {
      showError('Preencha email e senha');
      return;
    }
    const response = await loginDoctor(email, password);
    if (response) {
      navigate('/patientList');
    }
  };

  return (
    <div className="login-container">
      <div className="login-image-container">
        <img src={ImagemLogin} className="login-image" />
      </div>
      <div className="login-form-container">
        <div className="login-form-wrapper">
          <div className="login-logo-content">
            <h1 className="login-logo">Prontuário+</h1>
          </div>
          <h1 className="login-title">Login</h1>
          <form className="login-form" onSubmit={handleSubmit}>
            <Input
              labelText="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <PasswordInput
              labelText="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button className="login-btn" type="submit">
              Logar
            </Button>
          </form>
          <Link to="/register" className="login-link">
            Criar uma conta
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
