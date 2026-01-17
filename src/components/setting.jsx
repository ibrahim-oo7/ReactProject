import Header from "./header";
import { useNavigate } from "react-router-dom";
import Sidebar from "./sidbar";
export default function Settings() {
  const navigate = useNavigate();
  return (
    <>
      <Header />

      <div className="settings-layout">
        {/* Sidebar */}
        <Sidebar/>
        {/* Main */}
        <main className="settings-content">
          <h1>Settings</h1>

          {/* Notifications */}
          <section className="card">
            <div className="card-header">
              <span>🔔</span>
              <h3>Notifications</h3>
            </div>

            <ul className="list">
              <li>
                Course updates
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </li>

              <li>
                New lessons available
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </li>

              <li>
                Assignment reminders
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </li>

              <li>
                Messages from instructors
                <label className="switch">
                  <input type="checkbox" defaultChecked />
                  <span className="slider"></span>
                </label>
              </li>
            </ul>
          </section>

          <div className="grid">
            {/* Security */}
            <section className="card">
              <div className="card-header">
                <span>🛡️</span>
                <h3>Security</h3>
              </div>

              <div className="row">
                <span>Two-factor authentication</span>
                <label className="switch">
                  <input type="checkbox" />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="row link">
                <span>Manage Devices</span>
                <span>›</span>
              </div>
            </section>

            {/* Appearance */}
            <section className="card">
              <div className="card-header">
                <span>🌙</span>
                <h3>Appearance</h3>
              </div>

              <p>Theme</p>
              <div className="radio-group">
                <label className="radio">
                  <input type="radio" name="theme" />
                  <span></span>
                  Light
                </label>

                <label className="radio">
                  <input type="radio" name="theme" defaultChecked />
                  <span></span>
                  Dark
                </label>
              </div>

              <p>Font Size</p>
              <div className="radio-group">
                <label className="radio">
                  <input type="radio" name="font" />
                  <span></span>
                  Small
                </label>

                <label className="radio">
                  <input type="radio" name="font" defaultChecked />
                  <span></span>
                  Medium
                </label>

                <label className="radio">
                  <input type="radio" name="font" />
                  <span></span>
                  Large
                </label>
              </div>

              <button className="btn-primary">Save Changes</button>
            </section>

            {/* Language */}
            <section className="card">
              <div className="card-header">
                <span>🌍</span>
                <h3>Language</h3>
              </div>

              <div className="select-wrapper">
                <select>
                  <option>Select Language</option>
                  <option>English</option>
                  <option>Français</option>
                  <option>Arabic</option>
                </select>
              </div>

              <button className="btn-primary">Save Changes</button>
            </section>

            {/* Danger Zone */}
            <section className="card danger">
              <div className="card-header">
                <span>⚠️</span>
                <h3>Danger Zone</h3>
              </div>

              <button className="btn-danger light">
                Logout from all devices
              </button>
              <button className="btn-danger">
                Delete account
              </button>
            </section>
          </div>
        </main>
      </div>
    </>
  );
}
