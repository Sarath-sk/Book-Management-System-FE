import { useOutletContext } from "react-router-dom";
import "./Library.css";
import Modal from "../components/Modal/Modal";
import AddBook from "./AddBook";
import { useState } from "react";
import axios from "axios";

const LibraryPage = () => {
  const { userDetail, books, token, refreshBooks } = useOutletContext();
  const isAdmin = userDetail?.role === "admin";
  const [open, setOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [dialogUpdateOpen, setDialogUpdateOpen] = useState(false);
  const [selectedBookDetails, setSelectedBookDetails] = useState(null);


  // Delete book by ID
  const handleDeleteBook = async () => {
    try {
      await axios.delete(`http://localhost:4000/books/${selectedBookId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setDialogOpen(false);
      setSelectedBookId(null);
      refreshBooks();
    } catch (error) {
      console.error(error.response?.data?.message);
    }
  };

  // Fetch book details by Id
  const getBookDetailsById = async (id) =>{
    try{
        const response = await axios.get(`http://localhost:4000/books/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
        });
        setSelectedBookDetails(response.data.book);
    }catch(error){
        console.error(error.response?.data?.message);
    }
  }

  // Borrow book by book id
  const borrowBookByBookId = async (bookId) =>{
    try{
      await axios.post(`http://localhost:4000/transactions/borrow/${bookId}`,{},
        {
          headers:{
            Authorization: `Bearer ${token}`
          }
        }
      );
      alert("Book has been borrowed successfully..!!");
      refreshBooks();
    }catch(error){
      console.error(error.response?.data?.message);
    }
  } 


  return (
    <div className="library-main">
      <div className="admin-action">
        {isAdmin && (
          <button
            onClick={() => setOpen(true)}
            className="primary-btn library-action"
          >
            Add New Book
          </button>
        )}
        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Add New Book"
        >
          <AddBook onSuccess={() => setOpen(false)} isUpdate={false} />
        </Modal>
      </div>
      <div className="library-content">
        {books.map((book) => (
          <div key={book._id}>
            <img
              className="book-image"
              src={book.coverImage}
              alt="Book-Image"
            />
            <strong>{book.title}</strong> - {book.author}
            <p>
                {book.stock} Left : {book.price} INR
            </p>
            {!isAdmin && (
              <button
                className="primary-btn library-action"
                disabled={book.stock === 0}
                onClick={()=>borrowBookByBookId(book._id)}
              >
                {book.stock === 0 ? "Out of Stock" : "Borrow"}
              </button>
            )}
            {isAdmin && (
              <div className="admin-actions">
                <button
                  onClick={() => {
                    setSelectedBookId(book._id);
                    setDialogUpdateOpen(true);
                    getBookDetailsById(book._id);
                  }}
                  className="primary-btn library-action"
                >
                  Update
                </button>
                <button
                  onClick={() => {
                    setSelectedBookId(book._id);
                    setDialogOpen(true);
                  }}
                  className="primary-btn library-action"
                >
                  Remove Book
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
      <Modal
        isOpen={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Do you want to remove this book?"
      >
        <div className="delete-modal">
          <button onClick={() => setDialogOpen(false)} className="seconday-btn">
            Cancel
          </button>
          <button onClick={handleDeleteBook} className="primary-btn">
            Delete
          </button>
        </div>
      </Modal>
      <div className="update-modal">
        <Modal
          isOpen={dialogUpdateOpen}
          onClose={() =>{setDialogUpdateOpen(false); setSelectedBookDetails(null);}}
          title="Update Book Details"
        >
          {selectedBookDetails && (
            <div className="update-modal">
            <AddBook
              key={selectedBookDetails._id}
              intialDataSet={selectedBookDetails}
              isUpdate={true}
              onSuccess={() => {
                setDialogUpdateOpen(false);
                setSelectedBookDetails(null);
                setSelectedBookId(null);
                refreshBooks();
              }}
            />
          </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default LibraryPage;
