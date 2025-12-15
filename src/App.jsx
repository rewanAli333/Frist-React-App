// import { useState } from 'react'
import _reactLogo from './assets/react.svg'
import _viteLogo from '/vite.svg'
import './App.css'
import Home from './Components/Home/Home';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Layout/Layout';
import About from './Components/About/About';
import Portfolio from './Components/Portfolio/Portfolio';
import Contact from './Components/Contact/Contact';
import Not from './Components/NotFound/Not';


let route = createBrowserRouter(
  [
  {
    path:'', element:<Layout />, children: [
      { index: 'home', element: <Home /> },
      { path: 'home', element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'portfolio', element: <Portfolio /> },
      { path: 'contact', element: <Contact /> },
      { path: '*', element: <Not /> }
  ]}
]
)


function App() {

  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  )
}

export default App
