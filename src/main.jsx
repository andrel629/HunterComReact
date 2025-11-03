import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Home from "./Pages/Home.jsx";
import Login from "./Pages/Login.jsx";
import Cadrasto from "./Pages/Cadrasto";
import AreaComun from "./Pages/AreaComun";





const rotas =createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {path:"/Login",
      element:<Login/>},
       {path:"/Cadrasto",
      element:<Cadrasto/>},
       {path:"/Comun",
      element:<AreaComun/>},
    ]
}
])


createRoot(document.getElementById('root')).render(
  <StrictMode >
    <RouterProvider router={rotas} />
  </StrictMode>,
)
