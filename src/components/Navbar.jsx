import { NavLink } from "react-router-dom";

function Navbar() {

  return (
    <nav className="navbar">

      <h2>Event Dashboard</h2>

      <div className="nav-links">

        <NavLink
          to="/"
          style={({isActive}) => ({
            color:
              isActive
              ? "#60a5fa"
              : "white"
          })}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/events"
          style={({isActive}) => ({
            color:
              isActive
              ? "#60a5fa"
              : "white"
          })}
        >
          Events
        </NavLink>

        <NavLink
          to="/participants"
          style={({isActive}) => ({
            color:
              isActive
              ? "#60a5fa"
              : "white"
          })}
        >
          Participants
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;