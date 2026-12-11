
import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <nav>
            <h2>9. Navigation</h2>
            <NavLink to="/">Dashboard</NavLink>{" | "}
            <NavLink to="/profile">Profile</NavLink>{" | "}
            <NavLink to="/settings">Settings</NavLink>
        </nav>
    );
};

export default Navbar;
