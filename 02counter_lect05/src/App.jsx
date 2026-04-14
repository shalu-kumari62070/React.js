import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter] = useState(0);

  let [bg, setBg] = useState("rgb");

  const changeBgColor = () => {
    let r = Math.floor(Math.random()*256);
    let g = Math.floor(Math.random()*256);
    let b = Math.floor(Math.random()*256);
    setBg(`rgb(${r}, ${g}, ${b})`);
  }

  const addValue = () =>{
    if(counter <20){
      setCounter(counter + 1)
      console.log("value = ", counter);
      console.log("Random value = ", Math.random())
    } 
  }

  const removeValue = () => {
    if(counter > 0)
    setCounter(counter - 1)
    console.log("value = ", counter);
  }

  return (
    <div style={{backgroundColor:bg}}>
     <h1>Click to Change: Increase & Decrease values</h1>
     <h2>Counter value : {counter }</h2>
     <button onClick={addValue}>Add Value</button> 
     {/* <button onClick={addValue()}></button> // Function turant run ho jayega (click ke bina ) */}
     <br />
     <br />
     <button onClick={removeValue}>Remove Value</button>
     <br/> <br/>
     <button onClick={changeBgColor}>click to change background color</button>
    </div>
  )
}

export default App
