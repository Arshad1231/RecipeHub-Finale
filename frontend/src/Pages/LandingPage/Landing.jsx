import React from 'react'
import { tester } from '../../API/ConnectionCRUD'

const Landing = () => {
  const [value, setValue] = React.useState('')

  const HandleConnections = async() => {
    try {
      const data = await tester();
      setValue(data.message);

    } catch (error) {
      console.log('Error in HandleConnections:', error)
    }
  }
  return (
    <div>
      This is the landing page. You can add your content here.
      <button onClick={HandleConnections}>Connect</button>
      <p>Welcome to the Recipe Hub!</p>
      <p>{value}</p>
    </div>
  )
}

export default Landing
