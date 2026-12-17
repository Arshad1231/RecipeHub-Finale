
import React, { useState } from 'react'
import {UserSignUpCRUD} from "../../API/AuthAPI"
const Signup = () => {

  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    userName: "",
    email: "",
    password: "",
    age: "",
    gender: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setUserData((prevData) => ({
      ...prevData,
      [name]: value
    }))
  }

  const HandleSubmit = async(e) => {
    e.preventDefault()
    
    const response = await UserSignUpCRUD(userData)
    console.log(response)
    
  }

  return (
    <div>
      <h1>Sign Up</h1>

      <form onSubmit={HandleSubmit}>

        <label>First Name</label>
        <input
          type="text"
          name="firstName"
          value={userData.firstName}
          onChange={handleChange}
        />

        <label>Last Name</label>
        <input
          type="text"
          name="lastName"
          value={userData.lastName}
          onChange={handleChange}
        />

        <label>Username</label>
        <input
          type="text"
          name="userName"
          value={userData.userName}
          onChange={handleChange}
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={userData.email}
          onChange={handleChange}
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          value={userData.password}
          onChange={handleChange}
        />

        <label>Age</label>
        <input
          type="number"
          name="age"
          value={userData.age}
          onChange={handleChange}
        />

        <label>Gender</label>
        <select
          name="gender"
          value={userData.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <button type="submit">Sign Up</button>

      </form>
    </div>
  )
}

export default Signup
