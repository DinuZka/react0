import { NavLink } from "react-router-dom";
import { NavData } from "./navbar_data";
import "../NavBar.css";

function NavBar() {
  return (
    <nav className="NavBox">
      <div className="NavBarContainer">
        <ul>
          {NavData.map((item) => (
            <li key={item.id}>
              <NavLink to={item.path} className="NavLink">
                {item.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
export default NavBar;
