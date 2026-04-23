function Header({ currentUser }) {
  const titles = {
    English: {
      title: "Budget Tracker",
      subtitle: "Student Finance App",
    },
    Russian: {
      title: "Трекер бюджета",
      subtitle: "Финансовое приложение студента",
    },
    Kazakh: {
      title: "Бюджет трекері",
      subtitle: "Студенттің қаржы қосымшасы",
    },
  };

  const language = currentUser?.language || "English";
  const text = titles[language] || titles.English;

  return (
    <header className="mobile-header">
      <h2>{text.title}</h2>
      <p>{text.subtitle}</p>
    </header>
  );
}

export default Header;