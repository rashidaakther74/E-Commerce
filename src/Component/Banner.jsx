import React from 'react'


const Banner = () => {
  return (
    <div>
        <div className="hero min-h-[300px]">
  <div className="hero-content text-center">
    <div className="max-w-md">
      <h1 className="text-4xl font-bold"><span className='text-pink-600'>Welcome</span> to <span className='text-red-500'> E-shop</span>
</h1>
      <p className="py-6 text-[15px] text-gray-700">
        "Your One-Stop Online Marketplace for Fashion, Electronics & More"
      </p>
      <button className="btn bg-gray-500 text-white">Shop Now</button>
    </div>
  </div>
</div>
    </div>
  );
};

export default Banner;