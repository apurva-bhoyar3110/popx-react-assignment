import "./Account.css";
import { useLocation } from "react-router-dom";
import img from "../assets/img.png";
import img1 from "../assets/img1.svg"; // Camera Icon

function Account() {
      const location = useLocation();

  const { fullName, email } = location.state || {
    fullName: "Marry Doe",
    email: "marry@gmail.com",
  };
  return (
    <div className="mobile-container">
      <div className="account-card">

        <div className="account-header">
          <h3>Account Settings</h3>
        </div>
        
        <div className="account-content">
        <div className="profile-section">

          <div className="profile-image">

            <img src={img} alt="profile" className="profile-pic" />

            <div className="camera-icon">
              <img src={img1} alt="camera" />
            </div>

          </div>

          <div className="profile-info">
            <h4>{fullName}</h4>
  <p>{email}</p>
          </div>

        </div>

        <p className="description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        <div className="dash"></div>

        <div className="empty-space"></div>

        <div className="bottom-dash"></div>
       </div>
      </div>
    </div>
  );
}

export default Account;