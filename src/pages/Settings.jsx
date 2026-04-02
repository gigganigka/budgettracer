import BackButton from "../components/BackButton";

function Settings() {
  return (
    <div className="page mobile-page">
      <BackButton />
      <h1>Settings</h1>

      <div className="settings-card">Theme: Light / Dark</div>
      <div className="settings-card">Currency: KZT</div>
      <div className="settings-card">Manage categories</div>
    </div>
  );
}

export default Settings;