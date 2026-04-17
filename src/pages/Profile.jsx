import BackButton from "../components/BackButton";
import { logoutUser } from "../auth";

function Profile({ currentUser, onLogout }) {
  const handleLogout = async () => {
    try {
      await logoutUser();
      onLogout();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>Profile</h1>

      <div className="profile-card">
        <div className="profile-avatar">
          {currentUser?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>

        <h2>{currentUser?.name}</h2>
        <p>{currentUser?.email}</p>
      </div>

      <div className="settings-card">Currency: KZT</div>
      <div className="settings-card">Theme: Light / Dark</div>
      <div className="settings-card">Google sign-in enabled</div>

      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Profile;