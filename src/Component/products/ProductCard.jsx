import React from 'react'
import Cong from './Cong'
import { Link } from 'react-router'

const ProductCard = ({product}) => {
  const {title,description,brand,price,tags,thumbnail} = product
  return (
    <div>
        
     <div className="card bg-gray-200 shadow-sm">
  <figure className="px-4 pt-10">
    <img
      src={thumbnail}
      alt={title}
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center rounded-2xl space-y-2">
    
    <div className='flex gap-1 justify-between'>
      <h2 className="card-title text-nowrap text-[16px]"> {title}</h2>
    <div className='badge badge-secondary  text-nowrap'>{brand}</div>
    </div>
    

   
    <p className='text-[14px] text-gray-700'>{description?.slice(0,100)}</p>
    
    <div className='card-action space-x-2'>
      {
        tags?.map((tag,index) => (
          <div className='badge text-white font-semi-bold bg-gray-500' key={index}>{tag}</div>
        ))
      }
    </div>
    <div className='text-pink-600 font-bold'><span className='text-gray-500'>price:</span> ${price} TK</div>


    <div className='w-full space-y-1'>
      <Link to = {`/products-details/${product?.id}`}  onClick={()=>document.getElementById('my_modal_2').showModal()}  className="btn btn-outline  w-full bg-red-500 text-white">
      Details</Link>
      <button className="btn btn-primary w-full ">Add to cart</button>
    </div>
  </div>
</div>
   <Cong />

    </div>
  )
}

export default ProductCard