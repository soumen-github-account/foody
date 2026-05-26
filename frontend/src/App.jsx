import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceHolder from './pages/PlaceHolder/PlaceHolder'
import Footer from './components/Footer/Footer'
import AppDownload from './components/AppDownload/AppDownload'
import LoginPopup from './components/LoginPopup/LoginPopup'
import AddProduct from './pages/AddProduct'
import {Toaster} from 'react-hot-toast';
import PrivateRoute from './components/protected/PrivateRoute'

const App = () => {

  const [showLogin,setShowLogin] = useState(false)

  return (
    <>
    {showLogin?<LoginPopup setShowLogin={setShowLogin} />:<></>}

    <div className='app'>
      <Navbar setShowLogin={setShowLogin} />
      <Toaster position='top-center'/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<PrivateRoute><Cart/></PrivateRoute>}/>
        <Route path='/order' element={<PlaceHolder/>}/>
        <Route path='/add-product' element={<AddProduct/>}/>
      </Routes>
      <AppDownload />
      
    </div>
    <Footer />
    </>
  )
}

export default App