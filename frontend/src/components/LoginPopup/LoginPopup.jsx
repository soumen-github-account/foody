import React, { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { login, register } from '../../services/authService'
import {toast} from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'

const LoginPopup = ({setShowLogin}) => {
  const {fetchUser} = useContext(StoreContext)
  const [currState,setCurrState] = useState("Login")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const navigate = useNavigate()
  const handleChange = (e) =>{
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const handleSubmit = async(e) =>{
    e.preventDefault();
    try {
      if(currState === 'Sign Up'){
        const res = await register(formData);
        toast.success("Register Successfully .");
        console.log(res.data);
        setShowLogin(false);
      } else{
        const res = await login({email: formData.email, password: formData.password});
        localStorage.setItem("token", res.data.token);
        await fetchUser();
        toast.success("Login successful");
        console.log(res.data);
        setShowLogin(false);
      }
    } catch (err) {
      toast.error("Registration failed.");
      console.log(err);
    }
  }

  return (
    <div className='login-popup'>
      <form onSubmit={handleSubmit} className="login-popup-container">
        <div className="login-popup-title">
            <h2>{currState}</h2>
            <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
        </div>
        <div className="login-popup-inputs">
            {currState==="Login"?<></>:<input type="text" placeholder='Your name' name='name' onChange={handleChange} required />}
            <input type="email" placeholder='Your email' name='email' onChange={handleChange} required />
            <input type="password" placeholder='Password' name='password' onChange={handleChange} required />
        </div>
        <button type='submit'>{currState==="Sign Up"?"Create account":"Login"}</button>
        <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>By continuing, i agree to the terms of use & privacy policy.</p>
        </div>
        {currState==="Login"
        ?<p>Create a new account? <span onClick={()=>setCurrState("Sign Up")}>Click here</span></p>
        :<p>Already have an account? <span onClick={()=>setCurrState("Login")}>Login here</span></p>
}
      </form>
    </div>
  )
}

export default LoginPopup