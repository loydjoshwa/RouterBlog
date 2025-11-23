import React from 'react'
import { useNavigate } from 'react-router-dom'

const Registration = () => {
 const navigate=useNavigate()
    function handlesubmit(e){
e.preventDefault()
      navigate("/login")
    }
  return (

    <div>
        <div>
        <form onSubmit={handlesubmit}>
            <h2>Registration</h2>
           <label htmlFor='username'>Username:</label>
           <input type='text' name='username' className='firstinput' /><br />
           <label htmlFor='email'>Email:</label>
           <input type='email' name='email' className='secondinput' /><br />
           <label htmlFor='password'>Password:</label>
           <input type='password' name='password' className='thirdinput' /><br />
           <label htmlFor='gender'>Gender:</label>
           <input type='radio' name='gender' id='male' className='gendermale'/>
           <label htmlFor='male'>Male</label>
           <input type='radio' name='gender' id='female' className='genderfemale'/>
           <label htmlFor='female'>Female</label><br />
           <button type='submit'>Register</button>

             

        </form>
        </div>
      
    </div>
  )
}

export default Registration
