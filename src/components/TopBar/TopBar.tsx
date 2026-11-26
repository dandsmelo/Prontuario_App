import { useAuth } from '../../hooks/useAuth';
import './topBar.css';
import { Link, useNavigate } from 'react-router-dom';
import { BsPeopleFill } from 'react-icons/bs';
import { IoIosPaper } from 'react-icons/io';
import { FaUser } from 'react-icons/fa';
import { MdOutlineKeyboardArrowDown } from 'react-icons/md';
import { useState } from 'react';

function TopBar() {
  const navigate = useNavigate();
  const { logout, getDoctorName } = useAuth();
  const [isLogoutOpen, setLogoutOpen] = useState<boolean>(false);

  const handleLogout = async () => {
    logout();
    navigate('/');
  };

  const doctorName = getDoctorName();
  const doctorFirstName = doctorName?.split(' ')[0] || '';

  return (
    <>
      <header className="topbar">
        <h3 className="logo">Prontuário+</h3>
        <div className="page-list-container">
          <Link to="/patientList" className="page-list-item">
            <BsPeopleFill className="icon" />
            <span className="page-link">Pacientes</span>
          </Link>
          <Link to="/attendanceList" className="page-list-item">
            <IoIosPaper className="icon" />
            <span className="page-link">Atendimentos</span>
          </Link>
        </div>
        <div
          className="logout-content"
          onClick={() => setLogoutOpen((prev) => !prev)}
          onBlur={() => setLogoutOpen(false)}
        >
          <div className="logout-icon">
            <FaUser />
          </div>
          <button className="logout-btn">{doctorFirstName}</button>
          <MdOutlineKeyboardArrowDown />
          {isLogoutOpen && (
            <div
              onClick={() => {
                setLogoutOpen(false);
                handleLogout();
              }}
              className="logout"
              onMouseDown={(event) => event.preventDefault()}
            >
              <span>Sair</span>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
export default TopBar;
