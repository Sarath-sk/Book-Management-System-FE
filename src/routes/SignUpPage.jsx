import axios from "axios";
import AuthForm from "../components/Form/AuthForm";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUpPage = () =>{
    const [isError, setError] = useState("");
    const navigate = useNavigate();
    const handleSignUp = async (formData) =>{
        try{
            const response = await axios.post("http://localhost:4000/user/register", {
                name: formData.name,
                email: formData.email,
                password: formData.password,
                gender: formData.gender,
                phoneNumber: formData.phoneNumber
            });
            console.log(response.data._id);
            console.log("Signedup successfully");
            setTimeout(()=>navigate("/login"), 1000)
        }catch(error){
            setError(error.response?.data?.message);
            console.error(error.response?.data?.message || "Registration failed");
            // formData.name="";
            // formData.email="";
            // formData.password="";
            // formData.gender="";
            // formData.phoneNumber="";
        }
        
    }
    return <AuthForm mode="register" onSubmit={handleSignUp} error={isError} />
}

export default SignUpPage