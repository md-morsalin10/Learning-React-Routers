import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './components/Root/Root.jsx';
import Home from './components/Home/Home.jsx';
import Mobiles from './components/Mobiles/Mobiles.jsx';
import Labtops from './components/Labtops/Labtops.jsx';
import Users from './components/Users/Users.jsx';

const router =createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {index: true, Component:Home},
      {path:"mobiles", Component:Mobiles},
      {path: "laptops", Component:Labtops},

      {  
        path: "users",
        loader: ()=> fetch('https://jsonplaceholder.typicode.com/users'),
        Component:Users
        }
    ]
  },
  {
    path:"home",
    element: <div>Hello From Home </div>
  },
  {
    path:"about",
    element: <div>About section</div>
  },
  {
    path:"app",
    Component: App
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <RouterProvider router={router} ></RouterProvider>
  </StrictMode>,
)
