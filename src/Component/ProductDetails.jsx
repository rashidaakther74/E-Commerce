import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";

const ProductDetails = () => {
    const { id } = useParams();
    const paramsId = Number(id)
    const [product, setProduct] = useState({})
     
    
       useEffect(() => {
        
        const handleFetchData = async () => {
            try{
        const response = await axios.get('https://dummyjson.com/products')
      setProduct(response?.data?.products?.find((product) =>product?.id === paramsId));
            }catch (error){
                console.error(error);
            }
    
       };
    
    
        handleFetchData()
       },[paramsId]);
       console.log(product);
    
    return <div className="flex justify-center items-center h-screen bg-gray-300">
      <div className=" w-[20%] bg-white rounded-xl p-6">
        <img className="w-full h-auto  rounded-xl mb-4"
          src={product.images} alt=""/>

        <h2 className="text-[20px] font-bold mb-2 text-red-600">{product.title}</h2>
        <p className="text-gray-600 mb-1">
          <span className="font-semibold text-black">Brand:</span> {product.brand}
        </p>
        <p className="text-gray-600 mb-1">
          <span className="font-semibold text-black">Category:</span> {product.category}
        </p>
        <p className="text-[18px] font-semibold text-red-600 mb-4">
          ${product.price}
        </p>

        <p className="text-gray-600 text-[12px] mb-4">{product.description}</p>

        <button className="w-full bg-blue-600 text-white py-2 rounded-xl">
          Add to Cart
        </button>
      </div>
    </div>
  
};

export default ProductDetails;