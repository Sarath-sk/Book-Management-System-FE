import { NavLink } from "react-router-dom"
import "./SideNavBar.css"

const SideNavBar = () =>{
    return(
        <div className="side-bar">
            <nav className="side-nav-items">
                <NavLink to="/" end>
                    Home
                </NavLink>
                <NavLink to="/library" end>
                    Library
                </NavLink>
                <NavLink to="/" end>
                    My Borrows
                </NavLink>
                <NavLink to="/" end>
                    Tab 3
                </NavLink>
                <NavLink to="/" end>
                    Tab 4
                </NavLink>
            </nav>
        </div>
    )
}

export default SideNavBar