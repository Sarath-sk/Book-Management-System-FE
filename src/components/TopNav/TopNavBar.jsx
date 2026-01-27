import "./TopNavBar.css"
// import axios from "axios";
import { useEffect} from "react";
import { useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";

const TopNavBar = () =>{

    const navigate = useNavigate();

    const handleLogout = () =>{
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        navigate("/login");
    }

    const checkTokenExpiry = () =>{
        const token = localStorage.getItem("token");
        if(!token) return;

        try{
            const decoded = jwtDecode(token);
            const currentTime = Date.now()/1000;

            if(decoded.exp < currentTime){
                console.warn("Token expired, login out..!!");
                handleLogout();
            }
        }catch(error){
            console.error(error);
            handleLogout();
        }
    }

    useEffect(()=>{
        checkTokenExpiry();
    }, []);


    return(
        <div className="navigation">
            <div className="nav-item">
                <img src="/Logo.png" alt="Book Management System" className="logo"/>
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