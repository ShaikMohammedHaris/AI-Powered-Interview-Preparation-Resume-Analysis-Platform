import React from 'react'
import {useNavigate,Link} from 'react-router'
import {useAuth} from '../hooks/useAuth'
import '../auth.form.scss'
const Register = () => {
  const navigate = useNavigate()
  const[username,setUsername] = React.useState('')
  const[email,setEmail] = React.useState('')
  const[password, setPassword] = React.useState('')
  const {loading,handleRegister} = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    let success = await handleRegister({username,email,password})
    if(success){
      navigate('/login')
    }
  }
  if(loading){
    return (<main><h1>loading.....</h1></main>)
  }

  return (
    <main>
      <div className='form-container'>
        
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
          <div className='input-group'>
            <label htmlFor='username'>Username</label>
            <input onChange={(e)=>{
              setUsername(e.target.value)
            }} type='text' id='username' name='username' placeholder='Enter your username' />
          </div>

          <div className='input-group'>
            <label htmlFor='email'>Email</label>
            <input onChange={(e)=>{
              setEmail(e.target.value)
            }} type='email' id='email' name='email' placeholder='Enter your email' />
          </div>

          <div className='input-group'>
            <label htmlFor='password'>Password</label>
            <input onChange={(e)=>{
              setPassword(e.target.value)
            }} type='password' id='password' name='password' placeholder='Enter your password' />
          </div>
          <button className='button primary-button' type='submit'>Register</button>
        </form>
        <p>Already have an account? <Link to='/login'>Login here</Link></p>
      </div>
    </main>
  )
}

export default Register
