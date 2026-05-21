import { useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();

  const userData = location.state || {
    fullName: "Marry Doe",
    email: "marrydoe@gmail.com",
  };

  return (
    <div className="container">
      <div className="profilePage">
        <div className="header">
          <h3>Account Settings</h3>
        </div>

        <div className="profileContent">
          <div className="profileTop">
            <div className="imageContainer">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
              />

              <div className="cameraIcon">📷</div>
            </div>

            <div>
              <h4>{userData.fullName}</h4>
              <p>{userData.email}</p>
            </div>
          </div>

          <p className="description">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing
            Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut
            Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;