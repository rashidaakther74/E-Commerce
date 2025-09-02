import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast'
import { createBrowserRouter} from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Contact from './Component/Contact.jsx'
import About from './Component/About.jsx'
import RootLayout from './layout/RootLayout.jsx'
import Shop from './Component/Shop.jsx'
import ProductDetails from './Component/ProductDetails.jsx'




const routing = createBrowserRouter([
  {
    path:"/",
    element: <RootLayout />,
    children:[
      {
        index:true,
        element:<App />

      },
      {
        path:"/about us",
        element:<About />
      },
      {
        path:"/shop",
        element:<Shop />
      },
      {
        path:"/contact",
        element:<Contact />
      },
      {
        path:"/products-details/:id",
        element:<ProductDetails />,

      }
      
    ]
  },
  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster position="top-center" reverseOrder={false}/>
    <RouterProvider router={routing} />
    
  </StrictMode>,
)
