import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Component/Home';
import Nav from './Component/Nav';
import ThemeProvider from './Context/ThemeContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import Reg from './Component/Reg';
import Login from './Component/Login';
import Logout from './Component/Logout';
import ProductD from './Component/ProductD';
import Cart from './Component/Cart';
import Admin from './Component/Admin';

const router  = createBrowserRouter(
  [
    {
      path:"/",
      element:<Nav />,
      children:[
        {
          index:"/home",
          element:<Home />
        },
         {
          path:"/home",
          element:<Home />
        },
         {
          path:"/reg",
          element:<Reg />
        },
          {
          path:"/login",
          element:<Login />
        },
          {
          path:"/logout",
          element:<Logout />
        },
         {
          path:"/product/:pid",
          element:<ProductD />
        },
          {
        path:'/cart',
        element:<Cart />
      },
       {
        path:'/admin',
        element:<Admin />
      },
      ]
    }
  ]
);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider>
     <RouterProvider router={router} />
     </ThemeProvider>
);

  
reportWebVitals();
