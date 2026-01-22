import { useOutletContext } from "react-router-dom";
import Table from "../components/Table/Table"
import axios from "axios";


const IssuedBooks = () =>{
    const {transactions, isAdmin, token, refreshTransactions, refreshBooks} = useOutletContext();
    

    // Return Book transaction
    const handleReturnBook = async (id) =>{
        try{
            await axios.put(`http://localhost:4000/transactions/return/${id}`, {},
                {
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            refreshTransactions();
            refreshBooks();
        }catch(error){
            console.error(error.response?.data?.message);
        }
    }
    

    return(
        <div className="table-container">
            <Table
                columns={[
                    {key: "bookTitle", label:"Book Title"},
                    {key: "userName", label:"Borrower Name"},
                    {key: "issueDate", label:"Issue Date", render: (value)=>new Date(value).toLocaleDateString()},
                    {key: "dueDate", label:"Due Date", render: (value)=>new Date(value).toLocaleDateString()},
                    {key: "status", label: "Status"}
                ]}
                data={transactions || []}
                actions={isAdmin==="admin" ? (row)=>(
                    <div className="action-btn">
                        {row.status === "Issued" && (
                            <button style={{padding: "3px"}} className="return-btn" onClick={()=>handleReturnBook(row._id)}>
                                Mark as Returned
                            </button>
                        )}
                    </div>
                ): null}
            />
        </div>
    )
}

export default IssuedBooks;