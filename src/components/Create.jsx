import React, { useContext, useState } from "react";
import { ProductContext } from "../utils/Context";
import { nanoid } from "nanoid"; // for unique ID
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Create() {
  const [products, setProducts] = useContext(ProductContext); // state to add product on Context
  const [title, setTitle] = useState(""); // state for title
  const [image, setImage] = useState(""); // state for image
  const [category, setCategory] = useState(""); // state for category
  const [price, setPrice] = useState(""); // state for price
  const [description, setDescription] = useState(""); // state for description
  const navigate = useNavigate();

  // function to handle from submit action
  const addProductHandler = (e) => {
    e.preventDefault(); // prevenet default behaviour of form
    if (
      title.trim().length < 2 ||
      category.trim().length < 5 ||
      image.trim().length < 5 ||
      price.trim().length < 1 ||
      description.trim().length < 10
    ) {
      alert("Each & Every Input must have 4 characters");
      return;
    }
    // save Input data
    const product = {
      id: nanoid(),
      title,
      image,
      category,
      price,
      description,
    };
    setProducts([...products, product]); // add new product to old one's
     toast.success("New Product Added"); // show notification
    // console.log(product);
    localStorage.setItem("products", JSON.stringify([...products, product])); // to save the created data into local storage
    navigate("/");
  };
  return (
    <>
      <form
        onSubmit={addProductHandler}
        className="h-screen w-screen p-[5%] flex flex-col items-center"
      >
        <h1 className="text-3xl w-1/2 mb-5">Add New Product</h1>
        {/* Input for image  */}
        <input
          type="url"
          placeholder=" Insert Image URL"
          className="text-1xl bg-zinc-200 rounded p-3 w-1/2 mb-3"
          onChange={(e) => setImage(e.target.value)} // sending title to state
          value={image}
        />
        {/* Input for title */}
        <input
          type="text"
          placeholder="Enter Title"
          className="text-1xl bg-zinc-200 rounded p-3 w-1/2 mb-3"
          onChange={(e) => setTitle(e.target.value)} // sending title to state
          value={title}
        />
        {/* for price and category  */}
        <div className="w-1/2 flex justify-between">
          <input
            type="text"
            placeholder="Enter Category"
            className="text-1xl bg-zinc-200 rounded p-3 w-[60%] mb-3"
            onChange={(e) => setCategory(e.target.value)} // sending title to state
            value={category}
          />
          <input
            type="number"
            placeholder="Price"
            className="text-1xl bg-zinc-200 rounded p-3 w-[38%] mb-3"
            onChange={(e) => setPrice(e.target.value)} // sending title to state
            value={price}
          />
        </div>
        {/* Imput for descripton */}
        <textarea
          className="text-1xl bg-zinc-200 rounded p-3 w-1/2 mb-3"
          onChange={(e) => setDescription(e.target.value)} // sending title to state
          value={description}
          rows="8"
          placeholder="Enter Product's Description Here"
        ></textarea>

        {/* button for adding */}
        <div className="w-1/2">
          <button className="py-2 px-5 border rounded-md border-blue-600 text-blue-500">
            Add Product
          </button>
        </div>
      </form>
    </>
  );
}
export default Create;
