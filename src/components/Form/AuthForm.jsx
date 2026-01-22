import { useState } from "react";
import { Link } from 'react-router-dom';
import "./AuthForm.css"

const AuthForm = ({mode, onSubmit, error}) =>{
    const [formData, setFormData] = useState({name:"", email:"", password:"", gender:"", phoneNumber:""});
    const isRegister = mode === "register";

    const handleChange = (e) =>{
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            await onSubmit(formData);

        }catch(error){
            console.error(error.response?.data?.message);
        }
    };

    return(
        <>
        <form onSubmit={handleSubmit} className="auth-form">
            <h2 className="text-center">{isRegister?'Create an account': 'Welcome Back'}</h2>
            <div className="form-group">
                <input type="email" name="email" placeholder="Email*" value={formData.email} onChange={handleChange} required/>
            </div>
            <div className="form-group">
                <input type="password" name="password" placeholder="Password*" value={formData.password} onChange={handleChange} required/>
            </div>
            {isRegister && (
                <div className="form-group register-group">
                    <input type="text" name="name" placeholder="Name*" value={formData.name} onChange={handleChange} required/> 
                    <div className="form-fields">
                        <select name="gender" id="gender" value={formData.gender} onChange={handleChange} required>
                            <option value="" disabled>Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="do not disclose">Do not Disclose</option>
                        </select>
                        <input type="tel" name="phoneNumber" placeholder="Phone number" maxLength={10} value={formData.phoneNumber} onChange={handleChange}/>
                    </div>
                </div>
            )}
            {error && <p className="error">{error}</p>}
            <button type="submit" className="primary-btn">{isRegister? 'Sign Up': 'Login'}</button>
            <span className="text-center">{isRegister ?(
                <>
                    Already have an account? <Link to="/login">Sign In</Link>
                </>):(
                    <>
                        Don't have account? <Link to="/register">Sign Up</Link>
                    </>)}
            </span>
        </form>
        </>
    );
};

export default AuthForm; 