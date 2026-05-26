import React from 'react'
import './Header.css'
import header_img from '../../assets/header.png'

const Header = () => {
  return (
    <div className='header'>
        <div className="header-contents">
            <h2>Order your favourite food here</h2>
            <p>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingridients and culinary
               expertise. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.
            </p>
            <button>View Menu</button>
        </div>
      <img src={header_img} alt="" className='header-compo'/>
    </div>
  )
}

export default Header