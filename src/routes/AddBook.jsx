import axios from "axios";
import { useState } from "react";
import "./AddBook.css"
import { useOutletContext } from "react-router-dom";

const AddBook = ({intialDataSet ={}, onSuccess, isUpdate}) =>{
    const {token, refreshBooks} = useOutletContext();
    const [formData, setFormData] = useState({
        title: intialDataSet.title || "",
        author: intialDataSet.author || "",
        isbn: intialDataSet.isbn || "",
        category: intialDataSet.category || "",
        publishedYear: intialDataSet.publishedYear || "",
        price: intialDataSet.price || "",
        stock: intialDataSet.stock || "",
        status: intialDataSet.status || "Available",
        description: intialDataSet.description || ""
    });


    const handleChange = (e) =>{
        const {name, value} = e.target;

        setFormData((prev)=>({
            ...prev, [name]: value
        }));
        window
    };

    const handleSubmit = async (e) =>{
        e.preventDefault();
        try{
            if(isUpdate){
                await axios.put(`http://localhost:4000/books/${intialDataSet._id}`, formData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            }else{
                await axios.post(`http://localhost:4000/books/add`, formData, 
                    {
                        headers:{
                            Authorization: `Bearer ${token}`
                        }
                    }
                );
            }
            onSuccess();
            refreshBooks();
        }catch(error){
            console.error(error.response?.data?.message);
        }
    };

    return(
        <form onSubmit={handleSubmit} className="add-book-form">
            <input type="text" name="title" placeholder="Title*" value={formData.title} onChange={handleChange} required />
            <input type="text" name="author" placeholder="Author*" value={formData.author} onChange={handleChange} required/>
            <input type="text" name="isbn" placeholder="ISBN*" value={formData.isbn} onChange={handleChange} required/>
            <input type="text" name="category" placeholder="Category*" value={formData.category} onChange={handleChange} required/>
            <input type="number" name="publishedYear" placeholder="Published Year*" value={formData.publishedYear} onChange={handleChange} required/>
            <input type="number" name="price" placeholder="Price*" value={formData.price} onChange={handleChange} required/>
            <input type="number" name="stock" placeholder="Stock*" value={formData.stock} onChange={handleChange} required/>

            <select name="status" value={formData.status} onChange={handleChange} required>
                <option value="Available">Available</option>
                <option value="Issued">Issued</option>
                <option value="Reserved">Reserved</option>
            </select>

            <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
            />

            <button type="submit" className="primary-btn">
                {isUpdate?"Update Book":"Add Book"}
            </button>
        </form>
    )
}


export default AddBook;