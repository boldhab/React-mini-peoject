import React, { useState } from 'react'
import './login.css'
import user_icon from '../src/assets/person.png'
import password_icon from '../src/assets/password.png'
import email_iocn from '../src/assets/email.png'
function Login() {
    const [action,setaction]=useState("Sign Up")
  return (
    <div className='container'>
        <div className="header">
            <div className="text">{action}</div>
            <div className="underline"></div>
        </div>
        <div className="inputs">
            {action==="Login"?<div> </div>:<div className="input">
                <img src={user_icon} alt="" />
                <input type="text" placeholder='username' />
            </div>}


            <div className="input">
                <img src={email_iocn} alt="" />
                <input type="text" placeholder='email' />
            </div>
    
            <div className="input">
                <img src={password_icon} alt="" />
                <input type="text" placeholder='password'/>
            </div>
            {action==="Sign Up"?<div></div>:<div className="password_lost">
                Lost password?? <span>click here</span>
            </div>}
            
            <div className="submitter_container">
                <div className={action==="Login"?"submit gray":"submit"} onClick={()=>{setaction("Sign Up")}}>Sign Up</div>
                <div className={action==="Sign Up"?"submit gray":"submit"} onClick={()=>{setaction("Login")}}>Login</div>
            </div>
        </div>
    </div>
  )
}
export default Login