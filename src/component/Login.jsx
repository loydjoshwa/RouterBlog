import React from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()
 function Handlelogin(e){
  e.preventDefault()
  navigate("/home")

 }


  return (
    <div>
      <div className='logined'>
        <h2>Login</h2>
        <form onSubmit={Handlelogin}>
          <label htmlFor="email">Email:</label>
          <input type='email' id='email' name='email'/><br />
          <label htmlFor='password'>Password</label>
          <input type='password' id="password" name='password'/><br />
          <button type='submit'>Login</button>


        </form>
      </div>
    </div>
  )
}

export default Login
