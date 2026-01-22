import {useOutletContext } from "react-router-dom";
import "./ProfileCard.css"
import Modal from "../Modal/Modal";
import { useEffect, useState } from "react";
import axios from "axios";


const ProfileCard = () =>{
    const {userDetail, token, refreshUser} = useOutletContext();
    const [changeDialog, setChangeDialog] = useState(false);
    const [update, setUpdate] = useState(false);
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        gender: "",
        phoneNumber: ""
    });
    const [password, setPassword] = useState({
        currenPassword: "",
        newPassword: "",
        confirmNewPassword: ""
    })

    useEffect(()=>{
        if(userDetail){
            const data = () =>{
                setFormData({
                name: userDetail.name || "",
                email: userDetail.email || "",
                gender: userDetail.gender || "",
                phoneNumber: userDetail.phoneNumber || ""
            }); 
            }
            data();
        }
    }, [userDetail]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value, // Updates the specific field being typed in
        }));
    };


    // Update User
    const handleUpdateUser = async (e) =>{
        e.preventDefault();
        try{
            await axios.put(`http://localhost:4000/user/update/${userDetail._id}`, formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            refreshUser();
            setUpdate(false);
        }catch(error){
            console.error(error.response?.data?.message);
        }
    }

    // Change Password
    const handleChangePassword = async (e) =>{
        e.preventDefault();
        if(password.newPassword !== password.confirmNewPassword){
            setError("Password is not matching.");
            return
        }
        try{
            await axios.put(`http://localhost:4000/user/update-password`,
                {
                    currentPassword: password.currenPassword,
                    newPassword: password.newPassword
                },
                {
                    headers: {
                        Authorization: `Bearer: ${token}`
                    }
                }
            );
            setChangeDialog(false);
        }catch(error){
            console.error(error.response?.data?.message)
        }
    }



    return(
        <div className="container">
            <div className="card-container">
                <div className="profile-details">
                    <h2>{userDetail.name}</h2>
                    <p>{userDetail.email}</p>
                    <p>{userDetail.phoneNumber}</p>
                </div>
                <div className="profile-actions">
                    <button onClick={()=>setChangeDialog(true)}>Change Password</button>
                    <Modal
                        isOpen={changeDialog}
                        onClose={()=>{setChangeDialog(false)}}
                        title="Change Password"
                    >
                        <form className="change-password" onSubmit={handleChangePassword}>
                            <input type="password" name="currentpassword" id="current-password" placeholder="Current Password" value={password.currenPassword} onChange={(e)=>setPassword({...password, currenPassword: e.target.value})}/>
                            <input type="password" name="newpassword" id="password" placeholder="New Password" value={password.newPassword} onChange={(e)=>setPassword({...password, newPassword: e.target.value})}/>
                            <input type="password" name="confirmpassword" id="confirm-password" placeholder="Confirm Password" value={password.confirmNewPassword} onChange={(e)=>setPassword({...password, confirmNewPassword: e.target.value})}/>
                            {error && <p className="error">{error}</p>}
                            <button type="submit" className="primary-btn">Change Password</button>
                        </form>
                    </Modal>
                </div>
            </div>
            <div>
                <button onClick={()=>setUpdate(true)}>Edit</button>
                <Modal
                    isOpen={update}
                    onClose={()=>{setUpdate(false)}}
                    title="Update User Details"
                >
                    <form onSubmit={handleUpdateUser} className="update-user-details">
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange}/>
                        <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} disabled/>
                        <select name="gender" id="gender" value={formData.gender} onChange={handleChange}>
                            <option value="" disabled>Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="do not disclose">Do not Disclose</option>
                        </select>
                        <input type="number" name="phoneNumber" id="phoneNumber" value={formData.phoneNumber} onChange={handleChange}/>
                        <button type="submit" className="primary-btn update">Update</button>
                    </form>
                </Modal>
            </div>
        </div>
    )
}

export default ProfileCard;