import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)
  let myobj = {
    username:"Ram",
    age:20
  }
  let newArr = [1, 2, 3, 4, 5];
  return (
    <>
      <h1 className='bg-green-400 text-black rounded-xl mb-4'> tailwind test </h1>
      <Card username = "chaiaurcode" someObj ={myobj} somearr = {newArr} 
      myobjs = {{
              username:"sita",
              age:21
              }}
      />
    </>
  )
}

export default App
