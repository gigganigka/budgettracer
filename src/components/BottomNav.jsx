import { Link, useLocation } from "react-router-dom";
import { GoHome, GoPerson } from "react-icons/go";
import { IoAdd } from "react-icons/io5";
import { FiActivity } from "react-icons/fi";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";

function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav floating-nav">
      <Link className={location.pathname === "/" ? "active" : ""} to="/">
        <GoHome size={24} />
      </Link>

      <Link className={location.pathname === "/statistics" ? "active" : ""} to="/statistics">
        <FiActivity size={22} />
      </Link>

      <Link className={location.pathname === "/add-expense" ? "active add-center" : "add-center"} to="/add-expense">
        <IoAdd size={28} />
      </Link>

      <Link className={location.pathname === "/budgets" ? "active" : ""} to="/budgets">
        <HiOutlineCurrencyDollar size={24} />
      </Link>

      <Link className={location.pathname === "/profile" ? "active" : ""} to="/profile">
        <GoPerson size={24} />
      </Link>
    </nav>
  );
}

export default BottomNav;