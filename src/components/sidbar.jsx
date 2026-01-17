import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
export default function Sidebar() {
    const user = useSelector(state => state.user);
    const navigate = useNavigate();
  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-box">F</div>
        <span className="logo-text">Forminnova</span>
      </div>

      {/* Welcome */}
      <div className="sidebar-welcome">
        <h4>Welcome back, {user}</h4>
        <p>Your current sales summary and activity.</p>
      </div>

      {/* Menu */}
      <ul className="sidebar-menu">
        <li className="menu-item">
          <span className="icon">🏠</span>
          <span>Dashboard</span>
        </li>

        <li className="menu-item">
          <span className="icon">👤</span>
          <span onClick={() => navigate('/body')}>Profile</span>
        </li>

        <li className="menu-item">
          <span className="icon">🔔</span>
          <span onClick={() => navigate('/notifications')}>Notifications</span>
          <span className="badge">3</span>
        </li>

        <li className="menu-item">
          <span className="icon">⚙️</span>
          <span onClick={() => navigate('/setting')}>Settings</span>
        </li>
      </ul>
    </aside>
  );
}
