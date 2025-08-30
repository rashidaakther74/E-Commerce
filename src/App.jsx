import React from 'react'
import Navbar from './Component/shared/Navbar';
import Banner from './Component/Banner';
import ProductsTwo from './Component/products/ProductsTwo';



export const App = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <ProductsTwo />
    </div>
  )
}

export default App;
