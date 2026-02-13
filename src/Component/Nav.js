import { NavLink, Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

function Nav(){

    const {user} = useContext(ThemeContext);
    //  console.log(user);
    return(
        <>
        <header>

        <nav className="navbar navbar-expand-sm bg-light navbar-light">
  <div className="container-fluid">
    <ul className="navbar-nav">
      <li className="nav-item">
        <NavLink className="nav-link active" to="/home">Home</NavLink>
      </li>
     <li className="nav-item">
        <NavLink className="nav-link" to="/about">About</NavLink>
      </li>
        {
        user === null?
        (
          <>
            <li>
         <Link to={'/login'} className="nav-link" >Login</Link>
      </li>
       <li>
         <Link to={'/reg'} className="nav-link" >Register</Link>
      </li>
      </>
        ):
        (
         <li>
         <Link to={'/logout'} className="nav-link" 
         >Logout</Link>
      </li>
        )
       }
       

      <li className="nav-item">
        <NavLink className="nav-link" to="/cart">Cart</NavLink>
      </li>
       <li className="nav-item">
        {user && user.username}
     </li>
    </ul>
  </div>
</nav>
            </header>
            <main>
                <Outlet />
            </main>
        </>
    )
}
export default Nav;