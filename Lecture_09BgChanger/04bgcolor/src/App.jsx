import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  // next way
  const colors = ["red", "green", "orange", "purple", "blue", "gray", "black", "pink"];

  return (
    // <div className="w-full h-screen duration-200"
    // style={{background: color}}> 

    // <div className="fixed flex flex-wrap
    // justify-center bottom-12 inset-x-0 px-2">
    //   <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
    //     <button 
    //     onClick={ () => {setColor("red")}}
    //     className="outline-none px-3 py-1 rounded-full text-white shadow-lg"
    //     style={{backgroundColor: "red"}}>Red</button>

    //     <button 
    //     onClick={ () => {setColor("green")}}
    //     className="outline-none px-3 py-1 rounded-full text-white shadow-lg"
    //     style={{backgroundColor: "green"}}>Green</button>

    //     <button 
    //     onClick={ () => {setColor("orange")}}
    //     className="outline-none px-3 py-1 rounded-full text-white shadow-lg"
    //     style={{backgroundColor: "orange"}}>Orange</button>

    //     <button 
    //     onClick={ () => {setColor("purple")}}
    //     className="outline-none px-3 py-1 rounded-full text-white shadow-lg"
    //     style={{backgroundColor: "purple"}}>Purple</button>

    //     <button 
    //     onClick={ () => {setColor("blue")}}
    //     className="outline-none px-3 py-1 rounded-full text-white shadow-lg"
    //     style={{backgroundColor: "blue"}}>Blue</button>

    //     <button 
    //     onClick={ () => {setColor("gray")}}
    //     className="outline-none px-3 py-1 rounded-full text-white shadow-lg"
    //     style={{backgroundColor: "gray"}}>Gray</button>

    //     <button 
    //     onClick={ () => {setColor("black")}}
    //     className="outline-none px-3 py-1 rounded-full text-white shadow-lg"
    //     style={{backgroundColor: "black"}}>Black</button>

    //     <button 
    //     onClick={ () => {setColor("pink")}}
    //     className="outline-none px-3 py-1 rounded-full text-white shadow-lg"
    //     style={{backgroundColor: "pink"}}>Pink</button>
    //   </div>
    // </div>

    // </div>
    // or next way
    <div style={{ backgroundColor: color, height:"100vh" }}>
      {
        colors.map((color)=>{
          return <button key={color} 
          onClick={()=>setColor(color)}
          // Button ka apna color
          style={{ backgroundColor: color }}
          >{color}</button>
        })
      }
    </div>
  )

}

export default App
