import React from 'react'
import "./AddProduct.css";
import { useState } from 'react';
import axios from 'axios'
import toast from 'react-hot-toast';

const AddProduct = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        image: null
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });                       
    };

    const handleImageChange = (e) =>{
        setFormData({
            ...formData, 
            image: e.target.files[0]
        })
    }

    const onSubmit = async(e) =>{
        e.preventDefault();
        try {
            setLoading(true);
            
            const formdata = new FormData();
            formdata.append("name", formData.name);
            formdata.append("description", formData.description);
            formdata.append("price", formData.price);
            formdata.append("category", formData.category);
            formdata.append("image", formData.image);


            const {data} = await axios.post("http://localhost:8000/admin/add-product", formdata, {withCredentials: true, headers:{"Content-Type":"multipart/form-data"}});
            if(data.success){
                toast.success(data.message);
                setFormData({
                    name: "",
                    description: "",
                    price: "",
                    category: "",
                    image: null
                })
            } else{
                console.log("hi")
                toast.error(data.message);
            }
        } catch (error) {
            console.log("hi")
            console.log(error);
        }
    }
  return (
    <div className="add-product-container">
        <form onSubmit={onSubmit} className="add-product-form">
            <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <textarea
                name="description"
                placeholder="Product Description"
                value={formData.description}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                name="category"
                placeholder="Category"
                value={formData.category}
                onChange={handleChange}
                required
            />

            <input
                type="file"
                name="image"
                accept='image/*'
                placeholder="Image URL"
                onChange={handleImageChange}
                required
            />

            <button type="submit">Add Product</button>
        </form>
    </div>
  )
}

export default AddProduct
