import React, { useContext, useEffect, useState } from "react";
import { ProductContext } from "../utils/Context";
import { nanoid } from "nanoid"; // for unique ID
import { useNavigate, useParams } from "react-router-dom";
function Edit() {
  const [products, setProducts] = useContext(ProductContext); // state to add product on Context

  // shift these to products and collectively set event for inputs and give them name as in product useState
  //   const [title, setTitle] = useState(""); // state for title
  //   const [image, setImage] = useState(""); // state for image
  //   const [category, setCategory] = useState(""); // state for category
  //   const [price, setPrice] = useState(""); // state for price
  //   const [description, setDescription] = useState(""); // state for description

  const navigate = useNavigate();
  // create new useState for products to get filtered product and put it into useeffect
  const { id } = useParams(); // take clicked Id from useParams
  const [product, setProduct] = useState({
    title: "",
    image: "",
    description: "",
    price: "",
    category: "",
  });

  useEffect(() => {
    setProduct(products.filter((p) => p.id == id)[0]);
  }, [id]);
  // after filtering set the product data to values

  // function for handled input change
  const changeHandler = (e) => {
    // console.log(e.target.name, e.target.value);

    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // function to handle from submit action
  const addProductHandler = (e) => {
    e.preventDefault(); // prevenet default behaviour of form
    if (
      product.title.trim().length < 2 ||
      product.category.trim().length < 5 ||
      product.image.trim().length < 5 ||
      product.price.trim().length < 1 ||
      product.description.trim().length < 10
    ) {
      alert("Each & Every Input must have 4 characters");
      return;
    }
    // console.log(product);

    // put back edited data
    const pi = products.findIndex((p) => p.id == id); // find the edited index
    const copyData = [...products];
    copyData[pi] = { ...products[pi], ...product }; // add edited data then all data

    // console.log(product, pi);
    // console.log(copyData);
    setProducts(copyData);
    localStorage.setItem("products", JSON.stringify(copyData));
    navigate(-1);

    // // save Input data
    // const product = {
    //   id: nanoid(),
    //   title,
    //   image,
    //   category,
    //   price,
    //   description,
    // };
    // setProducts([...products, product]); // add new product to old one's
    // // toast.success("New Product Added"); // show notification
    // // console.log(product);
    // localStorage.setItem("products", JSON.stringify([...products, product])); // to save the created data into local storage
    // navigate("/");
  };
  return (
    // exactly same as create
    <>
      <form
        onSubmit={addProductHandler}
        className="h-screen w-screen p-[5%] flex flex-col items-center"
      >
        <h1 className="text-3xl w-1/2 mb-5">Edit Product</h1>
        {/* Input for image  */}
        <input
          type="url"
          placeholder=" Insert Image URL"
          className="text-1xl bg-zinc-200 rounded p-3 w-1/2 mb-3"
          onChange={changeHandler} // call the handler function
          name="image" // give name as exact as in product use state
          value={product && product.image}
        />
        {/* Input for title */}
        <input
          type="text"
          placeholder="Enter Title"
          className="text-1xl bg-zinc-200 rounded p-3 w-1/2 mb-3"
          onChange={changeHandler} // call the handler function
          name="title" // give name as exact as in product use state
          value={product && product.title}
        />
        {/* for price and category  */}
        <div className="w-1/2 flex justify-between">
          <input
            type="text"
            placeholder="Enter Category"
            className="text-1xl bg-zinc-200 rounded p-3 w-[60%] mb-3"
            onChange={changeHandler} // call the handler function
            name="category" // give name as exact as in product use state
            value={product && product.category}
          />
          <input
            type="number"
            placeholder="Price"
            className="text-1xl bg-zinc-200 rounded p-3 w-[38%] mb-3"
            onChange={changeHandler} // call the handler function
            name="price" // give name as exact as in product use state
            value={product && product.price}
          />
        </div>
        {/* Imput for descripton */}
        <textarea
          className="text-1xl bg-zinc-200 rounded p-3 w-1/2 mb-3"
          onChange={changeHandler} // call the handler function
          name="description" // give name as exact as in product use state
          value={product && product.description}
          rows="8"
          placeholder="Enter Product's Description Here"
        ></textarea>

        {/* button for adding */}
        <div className="w-1/2">
          <button className="py-2 px-5 border rounded-md border-blue-600 text-blue-500">
            Edit Product
          </button>
        </div>
      </form>
    </>
  );
}
export default Edit;
