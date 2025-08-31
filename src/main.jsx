import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import SingleProduct from './pages/SingleProduct.jsx'

import Signup from './pages/Signup.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    element:<Layout />,
    children:[
      {
        path:'/',
        element:<Home />
      },
      {
        path:'/product/:id',
        element:<SingleProduct />
      },
    ]

  },
  {

    path:'/signup',
    element:<Signup />
  },
 

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
