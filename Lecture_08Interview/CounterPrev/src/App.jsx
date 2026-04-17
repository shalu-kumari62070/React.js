import { useState } from 'react'

function App() {

  const [counter, setCounter] = useState(0)

  const addValue = () =>{
      // setCounter(counter + 1);
      // setCounter(counter + 1);
      // setCounter(counter + 1);
      // this is wrong way

      // now we learn right way
      // setCounter(prevcounter => prevcounter + 1);
      // setCounter(prevcounter => prevcounter + 1);
      // setCounter(prevcounter => prevcounter + 1);
      // or
      setCounter(counter => counter + 1);
      setCounter(counter => counter + 1);
      setCounter(counter => counter + 1);
      // Note:
      // setCounter(()=>{}) // ye accept karta hai.
  }

  return(
    <div>
      <h1>Counter = {counter}</h1>
       <button onClick={addValue}>Add Value</button> 
    </div>
  )
}

export default App