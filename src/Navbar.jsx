import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navlinks">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/add-recipe">Add Recipe</NavLink>
        <NavLink to="/favorite" className='fav'>Favorite</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;


