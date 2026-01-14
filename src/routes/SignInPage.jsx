import axios from "axios";
import { useState } from "react";
import AuthForm from "../components/Form/AuthForm";
// import { useNavigate } from "react-router-dom";

const SignInPage = () =>{
    const [isError, setError] = useState("");
    // const navigate = useNavigate();

    const handleSignin = async (formData) =>{
        try{
            const response = await axios.post("http://localhost:4000/user/login", {
                email: formData.email,
                password: formData.password
            });
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("userId", response.data.user.id);
            console.log("Logged into application");
            // setTimeout(()=>navigate("/"), 1000);
            window.location.href = "/"
        }catch(error){
            setError("Invalid Email or Password")
            console.error(error.response?.data?.message || "Login failed");
            formData.email=""
            formData.password=""
        }  
    };

    return <AuthForm mode="signin" onSubmit={handleSignin} error={isError}/>
}

export default SignInPage