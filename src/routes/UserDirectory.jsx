import { useEffect, useState } from "react"
import Table from "../components/Table/Table"
import axios from "axios";
import {useOutletContext } from "react-router-dom";


const UserDirectoryPage = () =>{
    const {token} = useOutletContext();
    const [usersList, setUsersList] = useState([]);

    // fetch all the users
    const fetchUsers = async () =>{
        try{
            const response = await axios.get(`http://localhost:4000/user/`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            const userDate = Array.isArray(response.data.users) ? (response.data.users):(response.data);
            setUsersList(userDate)
        }catch(error){
            console.error(error.response?.data?.message);
        }
    }

    useEffect(()=>{
        const fetch = () =>{
            fetchUsers();
        }
        fetch()
    },[]);


    const userRoles = usersList.filter(user=>user.role === "user");

    return(
        <div className="table-container">
            <Table
                columns={[
                    {key: "name", label:"Name"},
                    {key: "email", label:"Email"},
                    {key: "gender", label:"Gender"},
                    {key: "phoneNumber", label:"Phone Number"}
                ]}
                data={userRoles}  
            />
        </div>
    )
}

export default UserDirectoryPage;