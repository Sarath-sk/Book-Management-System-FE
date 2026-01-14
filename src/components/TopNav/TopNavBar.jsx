import "./TopNavBar.css"
// import axios from "axios";
// import { useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";

const TopNavBar = () =>{

    const navigate = useNavigate();

    const handleLogout = () =>{
        navigate("/login");
        localStorage.removeItem("token");
    }

    return(
        <div className="navigation">
            <div className="nav-item">
                <p>Logo</p>
            </div>
            <div className="nav-item">
                <h2>Book Management System</h2>
            </div>
            <div className="nav-item">
                <button className="seconday-btn" onClick={handleLogout}>Logout</button>
            </div>
        </div>
    )
}

export default TopNavBar;