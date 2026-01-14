import { useEffect, useState } from "react";
import axios from "axios";
import { Outlet } from "react-router-dom";
import SideNavBar from "../components/SideNav/SideNavBar";
import TopNavBar from "../components/TopNav/TopNavBar";
import Home from "../routes/Home";
import LibraryPage from "../routes/Library";

const DashboardLayout = () =>{
    const token = localStorage.getItem("token");
    const [userDetail, setUserDetail] = useState([]);
    const [loading, setLoading] = useState(true);
    const [books, setBooks] = useState([]);
    const [count, setCount] = useState({
        total: 0,
        avaialbe: 0,
        issued: 0
    })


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
                avaialbe: availableBooks.length,
                issued: issuedBooks.length
            })
        }catch(error){
            console.error(error.response?.data?.message);
        }
    };

    const availableBooks = books.filter(
        (book) => book.status === "Available"
    );

    const issuedBooks = books.filter(
        (book) => book.status === "Issued"
    );

    // for rending user
    useEffect(()=>{
        
        const loadData = async () =>{
            await getUserDetails();
            await getBooksDetails();
        };
        loadData();
    }, []);


    return(
        <div className="dashboard-layout">
            <SideNavBar/>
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
                            refreshBooks: getBooksDetails
                        }}
                    />
                </div>
            </div>
        </div>
    )
}


export default DashboardLayout;