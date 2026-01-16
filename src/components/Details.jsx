import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "../utils/axios";
import Loading from "./Loading";
import { ProductContext } from "../utils/Context";
function Details() {
  //const { products } = useContext(ProductContext); // fetch data of products from context
  const [products, setProducts] = useContext(ProductContext); // state to access all products data
  const [product, setProduct] = useState(null); // state to save single product data
  const navigate = useNavigate(); // for navigation

  // we can get the single data from function by Id
  const { id } = useParams(); // get the clicked ID

  // now we don't want this

  // const getSingleProduct = async () => {
  //   try {
  //     const { data } = await axios.get(`/products/${id}`);
  //     // save the data to state
  //     setProduct(data);

  //     // console.log(data);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };
  // // call the get SingleProduct function automatically

  useEffect(() => {
    if (!product) {
      setProduct(products.filter((p) => p.id == id)[0]);
    }
    // getSingleProduct();
  }, []);

  //function for delete handler
  const productDeleteHandler = () => {
    const filteredProducts = products.filter((p) => p.id != id); // filter the data by removing the deleted item
    setProducts(filteredProducts); // set the enw data
    localStorage.setItem("products", JSON.stringify(filteredProducts)); // store new filtered to local storage
    navigate("/");
  };

  return (
    // Main container
    // if product not available then loading O/W data
    <>
      {!product ? (
        <Loading />
      ) : (
        <div className="w-[70%] h-full container m-auto py-[10%] flex justify-center">
          {/* Image of product */}
          <img
            className="w-[40%] h-[90%] object-contain"
            src={`${product.image}`}
            alt=""
          />
          {/*Daetails of product  */}
          <div className="content w-[50%]">
            <h1 className="text-4xl mt-6">{product.title}</h1>
            <h3 className="text-zinc-600  text-xl">{product.category}</h3>
            <h2 className="text-red-500 text-2xl"> $ {product.price}</h2>
            <p className=" mb-5 mt-2 text-sm"> {product.description}</p>
            {/*Buttons for edit and delete */}
            <Link to={`/edit/${product.id}`} className=" py-2 px-5 mr-5 border rounded-md border-blue-500 text-blue-500">
              Edit 
            </Link>
            <button
              onClick={() => productDeleteHandler(product.id)}
              className="py-2 px-5 border rounded-md border-red-500 text-red-500"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export default Details;
