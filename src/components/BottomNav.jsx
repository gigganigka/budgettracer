import { Link, useLocation } from "react-router-dom";

function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      <Link className={location.pathname === "/" ? "active" : ""} to="/">
        Home
      </Link>
      <Link
        className={location.pathname === "/history" ? "active" : ""}
        to="/history"
      >
        History
      </Link>
      <Link
        className={location.pathname === "/statistics" ? "active" : ""}
        to="/statistics"
      >
        Stats
      </Link>
      <Link
        className={location.pathname === "/budgets" ? "active" : ""}
        to="/budgets"
      >
        Budget
      </Link>
      <Link
        className={location.pathname === "/profile" ? "active" : ""}
        to="/profile"
      >
        Profile
      </Link>
    </nav>
  );
}

export default BottomNav;