import BackButton from "../components/BackButton";

function Settings() {
  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>Settings</h1>

      <div className="settings-card">Theme: Light / Dark</div>
      <div className="settings-card">Language: English</div>
      <div className="settings-card">Notifications: Enabled</div>
    </div>
  );
}

export default Settings;