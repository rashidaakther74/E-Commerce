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
        path:"/contact",
        element:<Contact />
      },
      {
        path:"/about us",
        element:<About />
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
