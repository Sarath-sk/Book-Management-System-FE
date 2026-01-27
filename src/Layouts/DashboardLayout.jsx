import { useEffect, useState } from "react";
import axios from "axios";
import { Outlet } from "react-router-dom";
import SideNavBar from "../components/SideNav/SideNavBar";
import TopNavBar from "../components/TopNav/TopNavBar";
import Home from "../routes/Home";
import LibraryPage from "../routes/Library";
import "./DashboardLayout.css"

const DashboardLayout = () =>{
    const token = localStorage.getItem("token");
    const [userDetail, setUserDetail] = useState([]);
    const [loading, setLoading] = useState(true);
    const [books, setBooks] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [users, setUsers] = useState([]);
    const [count, setCount] = useState({
        total: 0,
        avaialbe: 0,
        issued: 0
    });
    const isAdmin = userDetail.role;

    const availableBooks = books.filter(
        (book) => book.status === "Available"
    );

    // Logged in user
    const getUserDetails = async () =>{
        try{
            const id = localStorage.getItem("userId");

            const response = await axios.get(`http://localhost:4000/user/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setUserDetail(response.data.user)
        }catch(error){
            console.error(error.response?.data?.message);
        }finally{
            setLoading(false);
        }
    };


    

    // Get the list of books
    const getBooksDetails = async () =>{
        try{
            const response = await axios.get("http://localhost:4000/books/allBooks",
                {
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setBooks(response.data.books);
            setCount({
                total: response.data.books.length,
                available: availableBooks.length
            })
        }catch(error){
            console.error(error.response?.data?.message);
        }
    };


    // get all the list of users
    const getAllUsers = async () =>{
        try{
            const response = await axios.get(`http://localhost:4000/user/`,
                {
                    headers:{
                        Authorization:`Bearer ${token}`
                    }
                }
            )
            setUsers(response.data.users);
        }catch(error){
            console.error(error.response?.data?.message);
        }
    }
    

    // Get user specific and admin transactions
    const fetchTransactions = async () =>{
        try{
            setLoading(true);

            const endPoint = isAdmin==="admin" ? `http://localhost:4000/transactions/allTransactions`:`http://localhost:4000/transactions/mytransactions`;

            const response = await axios.get(endPoint,
                {
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setTransactions(response.data.transactions);
        }catch(error){
            console.error(error.response?.data?.message);
        }finally{
            setLoading(false);
        }
    }

    // for rending user
    useEffect(()=>{
        
        const loadData = async () =>{
            await getUserDetails();
            await getBooksDetails();
            
        };
        loadData();
    }, []);


    useEffect(() => {
        if (userDetail && userDetail.role) {
            fetchTransactions();
        }
        if(userDetail && userDetail.role==="admin"){
            getAllUsers();
        }   
    }, [userDetail]);


    return(
        <div className="dashboard-layout">
            <SideNavBar isAdmin={isAdmin}/>
            <div className="dashboard-main">
                <TopNavBar/>
                <div className="dashboard-content">
                    <Outlet
                        context={{
                            token,
                            userDetail,
                            books,
                            count,
                            loading,
                            refreshBooks: getBooksDetails,
                            transactions,
                            isAdmin,
                            users,
                            refreshTransactions: fetchTransactions,
                            refreshUser: getUserDetails
                        }}
                    />
                </div>
            </div>
        </div>
    )
}


export default DashboardLayout;