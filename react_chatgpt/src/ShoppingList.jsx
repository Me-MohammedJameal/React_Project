import React from 'react'
import { useState } from 'react'

const ShoppingList = () => {
    const [items, setItems] = useState(["🍎", "🍪", "🍫", "🍇", "🍉"])

  return (
    <div>
        <h3>
        Shopping List
        </h3>
        <ul>
            {items.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    </div>
  )
}


export default ShoppingList