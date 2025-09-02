import React from 'react'
import Navbar from './Component/shared/Navbar';
import Banner from './Component/Banner';
import ProductsTwo from './Component/products/ProductsTwo';
import About from './Component/About';
import Contact from './Component/Contact';




export const App = () => {
  return (
    <div className='max-w-7xl mx-auto'>
      <Banner />
      <About />
      <Contact />
      <ProductsTwo />
    </div>
  )
}

export default App;
