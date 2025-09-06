import { useState } from 'react'

const Counter = ({ title }) => {
  const [count, setCount] = useState(0)
  const increment = () => {
    setCount(prev => prev + 1)
  }

  return (
    <div>
      <h2>{title}</h2>
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
        <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
    
export default Counter