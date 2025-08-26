import React from 'react'
import Navbar from './Component/shared/Navbar';
import Banner from './Component/Banner';
import Products from './Component/products/products';


export const App = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <Products />
    </div>
  )
}

export default App;
