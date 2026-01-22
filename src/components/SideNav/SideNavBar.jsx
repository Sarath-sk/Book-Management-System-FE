import { NavLink } from "react-router-dom"
import "./SideNavBar.css"

const SideNavBar = ({isAdmin}) =>{
    return(
        <div className="side-bar">
            <nav className="side-nav-items">
                <NavLink to="/" end>
                    {isAdmin==="admin"?"Admin Overview":"Dashboard"}
                </NavLink>
                <NavLink to="/explore" end>
                    {isAdmin==="admin"?"Manage Catalog":"Explore Books"}
                </NavLink>
                <NavLink to="/transactions" end>
                    {isAdmin==="admin"?"All Issued Books":"Active Loans"}
                </NavLink>
                <NavLink to={isAdmin==="admin"?"/users":"/reading-history"} end>
                    {isAdmin==="admin"?"User Directory":"Reading History"}
                </NavLink>
                <NavLink to={isAdmin==="admin"?"/system-settings":"/profile-settings"} end>
                    {isAdmin==="admin"?"System Settings":"Profile Settings"}
                </NavLink>
            </nav>
        </div>
    )
}

export default SideNavBar