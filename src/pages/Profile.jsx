import { useEffect, useRef, useState } from "react";
import { FiMoreVertical } from "react-icons/fi";
import { IoChevronBack } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../auth";

function Profile({ currentUser, onLogout, onSaveProfile }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [live, setLive] = useState("");
  const [number, setNumber] = useState("");
  const [currency, setCurrency] = useState("Tenge");
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState(false);
  const [language, setLanguage] = useState("English");
  const [avatar, setAvatar] = useState(null);
  const [about, setAbout] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (!currentUser) return;

    setFullName(currentUser.name || "");
    setEmail(currentUser.email || "");
    setDateOfBirth(currentUser.dateOfBirth || "");
    setGender(currentUser.gender || "");
    setLive(currentUser.live || "");
    setNumber(currentUser.number || "");
    setCurrency(currentUser.currency || "Tenge");
    setNotifications(currentUser.notifications ?? true);
    setTheme(currentUser.theme ?? false);
    setLanguage(currentUser.language || "English");
    setAvatar(currentUser.avatar || null);
    setAbout(currentUser.about || "");
  }, [currentUser]);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", theme);
  }, [theme]);

  const profileText = {
    English: {
      title: "Profile",
      aboutPlaceholder: "Tell us about yourself",
      personal: "Personal information",
      fullName: "Full name",
      email: "Email Address",
      dob: "Date of Birth",
      gender: "Gender",
      live: "Live",
      number: "Number",
      save: "Save",
      currency: "Currency",
      notifications: "Notifications",
      theme: "Theme",
      language: "Language",
      logout: "Logout",
      saved: "Profile saved",
      notificationsOn: "Notifications turned on",
      notificationsOff: "Notifications turned off",
      themeDark: "Dark theme enabled",
      themeLight: "Light theme enabled",
    },
    Russian: {
      title: "Профиль",
      aboutPlaceholder: "Расскажите о себе",
      personal: "Личная информация",
      fullName: "Полное имя",
      email: "Электронная почта",
      dob: "Дата рождения",
      gender: "Пол",
      live: "Где живёте",
      number: "Номер",
      save: "Сохранить",
      currency: "Валюта",
      notifications: "Уведомления",
      theme: "Тема",
      language: "Язык",
      logout: "Выйти",
      saved: "Профиль сохранён",
      notificationsOn: "Уведомления включены",
      notificationsOff: "Уведомления выключены",
      themeDark: "Тёмная тема включена",
      themeLight: "Светлая тема включена",
    },
    Kazakh: {
      title: "Профиль",
      aboutPlaceholder: "Өзіңіз туралы жазыңыз",
      personal: "Жеке ақпарат",
      fullName: "Толық аты-жөні",
      email: "Электрондық пошта",
      dob: "Туған күні",
      gender: "Жынысы",
      live: "Тұратын жері",
      number: "Нөмір",
      save: "Сақтау",
      currency: "Валюта",
      notifications: "Хабарламалар",
      theme: "Тақырып",
      language: "Тіл",
      logout: "Шығу",
      saved: "Профиль сақталды",
      notificationsOn: "Хабарламалар қосылды",
      notificationsOff: "Хабарламалар өшірілді",
      themeDark: "Қараңғы тақырып қосылды",
      themeLight: "Жарық тақырып қосылды",
    },
  };

  const text = profileText[language] || profileText.English;

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage("");
    }, 2000);
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setAvatar(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    try {
      await onSaveProfile({
        name: fullName,
        email,
        avatar,
        about,
        dateOfBirth,
        gender,
        live,
        number,
        currency,
        notifications,
        theme,
        language,
      });

      showToast(text.saved);
    } catch (error) {
      showToast(error.message);
    }
  };

  const handleNotificationsChange = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    showToast(newValue ? text.notificationsOn : text.notificationsOff);
  };

  const handleThemeChange = () => {
    const newValue = !theme;
    setTheme(newValue);
    showToast(newValue ? text.themeDark : text.themeLight);
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      onLogout();
    } catch (error) {
      showToast(error.message);
    }
  };

  return (
    <div className="profile-design-page">
      <div className="profile-topbar">
        <button
          type="button"
          className="topbar-icon-btn"
          onClick={() => navigate(-1)}
        >
          <IoChevronBack size={22} />
        </button>

        <h2>{text.title}</h2>

        <button type="button" className="topbar-icon-btn">
          <FiMoreVertical size={20} />
        </button>
      </div>

      <div className="profile-blue-header"></div>

      <div className="profile-design-card">
        <div className="profile-avatar-wrap">
          <button
            type="button"
            className="profile-photo-button"
            onClick={handleAvatarClick}
          >
            {avatar ? (
              <img src={avatar} alt="avatar" className="profile-photo-preview" />
            ) : (
              <div className="profile-photo-fallback">
                {fullName?.charAt(0)?.toUpperCase() || "U"}
              </div>
            )}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden-file-input"
            onChange={handleAvatarChange}
          />
        </div>

        <h3>{fullName || "Name Namovich"}</h3>

        <textarea
          className="about-input"
          placeholder={text.aboutPlaceholder}
          rows={3}
          value={about}
          onChange={(event) => setAbout(event.target.value)}
        />

        <div className="profile-section-title">{text.personal}</div>

        <div className="profile-form-grid">
          <div className="profile-input-group">
            <label>{text.fullName}</label>
            <input
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
            />
          </div>

          <div className="profile-input-group">
            <label>{text.email}</label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="profile-input-group">
            <label>{text.dob}</label>
            <input
              type="text"
              value={dateOfBirth}
              onChange={(event) => setDateOfBirth(event.target.value)}
            />
          </div>

          <div className="profile-input-group">
            <label>{text.gender}</label>
            <input
              type="text"
              value={gender}
              onChange={(event) => setGender(event.target.value)}
            />
          </div>

          <div className="profile-input-group">
            <label>{text.live}</label>
            <input
              type="text"
              value={live}
              onChange={(event) => setLive(event.target.value)}
            />
          </div>

          <div className="profile-input-group">
            <label>{text.number}</label>
            <input
              type="text"
              value={number}
              onChange={(event) => setNumber(event.target.value)}
            />
          </div>
        </div>

        <button type="button" className="profile-save-btn" onClick={handleSave}>
          {text.save}
        </button>

        <div className="settings-block">
          <h4>{text.currency}</h4>
          <select
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
          >
            <option>Tenge</option>
            <option>Dollar</option>
            <option>Euro</option>
            <option>Ruble</option>
          </select>
        </div>

        <div className="settings-block switch-row">
          <h4>{text.notifications}</h4>
          <label className="switch">
            <input
              type="checkbox"
              checked={notifications}
              onChange={handleNotificationsChange}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="settings-block switch-row">
          <h4>{text.theme}</h4>
          <label className="switch">
            <input
              type="checkbox"
              checked={theme}
              onChange={handleThemeChange}
            />
            <span className="slider"></span>
          </label>
        </div>

        <div className="settings-block">
          <h4>{text.language}</h4>
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
          >
            <option>English</option>
            <option>Russian</option>
            <option>Kazakh</option>
          </select>
        </div>

        <button className="logout-button profile-logout-btn" onClick={handleLogout}>
          {text.logout}
        </button>
      </div>

      {toastMessage && <div className="profile-toast">{toastMessage}</div>}
    </div>
  );
}

export default Profile;