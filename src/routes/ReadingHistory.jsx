import Table from "../components/Table/Table";
import { useOutletContext } from "react-router-dom";


const ReadingHistory = ()=>{
    const {transactions} = useOutletContext();
    const returnedTransactions = transactions?.filter((t)=>t.status==="Returned")||[];

    return(
        <div className="table-container">
            <Table
                columns={[
                    {key: "bookTitle", label:"Book Title"},
                    {key: "issueDate", label:"Issue Date", render: (value)=>new Date(value).toLocaleDateString()},
                    {key: "dueDate", label:"Due Date", render: (value)=>new Date(value).toLocaleDateString()},
                    {key: "returnDate", label: "Return Date", render: (value)=>new Date(value).toLocaleDateString()},
                    {key: "status", label: "Status"}
                ]}
                data={returnedTransactions || []}
            />
        </div>
    )
}

export default ReadingHistory;