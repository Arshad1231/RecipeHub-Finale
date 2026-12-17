import React from 'react'
import { useState } from 'react'
import {UserLoginCRUD } from '../../API/AuthAPI'

const Login = () => {
  const [data, setData] = useState({
    email: '',
    password: ''
  })
  const handleSubmit = async (e)=>{
    e.preventDefault()
    const reponse = await UserLoginCRUD (data)
    console.log(reponse)
  }

  return (
    <div>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input type="email" name="email" value = {data.email} onChange={(e)=>{
            setData({...data,email:e.target.value})
          }}/>
          <label htmlFor="password">Password</label>
          <input type="password" name="password" value = {data.password} onChange={(e)=>{
            setData({...data,password:e.target.value})
          }}/>
          <button type="submit">Login</button>

        </form>
    </div>
  )
}

export default Login
    