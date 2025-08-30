import axios from 'axios';

import ProductCard from './ProductCard'
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

const ProductsTwo = () => {

    const [products, setProducts] = useState([])
    const [search, setSearch] = useState("")

   

   useEffect(() => {
    
    const handleFetchData = async () => {
    const response = await axios.get('https://dummyjson.com/products')
    setProducts(response?.data?.products);

   };


    handleFetchData()
   },[])

   const handleSearch = (e) => {
    e.preventDefault()
    if(search.trim() === ""){
  toast.error("Please provide any text");
  return;
}
  setProducts(
    products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
  );
  setSearch("");
};


  return (
  <div className='pb-50 px-4 sm:px-7 lg:px-20'>
    <div className='text-center'>
      <h1 className='text-[35px] text-red-600 font-semibold'>Products</h1>
      <p className='text-[15px]'>Show my all products</p>
    </div>
    <form className='mt-15' onSubmit={handleSearch}>
      <input value={search} onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Type here" className="input" />
      <button type='submit' className='btn btn-primary ml-3'>Search</button>
    </form>
   <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5'>
     {products?.map((product,index) => (
        <ProductCard key={index} product={product}/>
      ))}
   </div>
  </div>
);
} 

export default ProductsTwo