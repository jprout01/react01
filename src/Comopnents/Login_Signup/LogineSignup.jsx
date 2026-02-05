import React, { useState } from 'react'
import './LogineSignup.css'
import user_icon from '../Assets/person.png'
import email_id from '../Assets/email.png'
import Password_icon from '../Assets/password.png' 


const LogineSignup = () => {

  const [action,setAction] = useState("Sign Up");
  return (
    <div>
      <div className='container'>

        <div className='header'>
          <div className="text">{action}</div>
          <div className="underline"></div>
        </div>

        <div className="inputs">

          <div className="input">
            <img src={user_icon} alt="user_icon" />
            <input type="text" placeholder='Name' /> 
          </div>

          <div className="input">
            <img src={email_id} alt="email_id" />
            <input type="email" placeholder='Email id' />
          </div>  

          <div className="input">
            <img src={Password_icon} alt="Password_icon" />
            <input type="password" placeholder='Password' />   
          </div>   
              
        </div>
        <div className="forgot-password" >Forgot Password <span>Click Here!</span></div>
        <div className="submit-container">
          <div className={action==="login"? "submit gray ": "submit"}onClick={()=>{setAction("login")}}>Sign Up</div>
          <div className={action==="Sign Up"?"submit gray":"submit"}onClick={()=>{setAction("Sign Up")}}>Login</div>

        </div>
      </div>
      
    </div>
  );
};

export default LogineSignup;
