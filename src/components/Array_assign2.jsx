//2)Add an Item to an Array in State

import React from 'react'
import { useState } from 'react';

const Array_assign2 = () => {
    const [items,setItems] = useState(["Apple","Banana","Mango"]);

    const Additem = () => {
        setItems([...items,"Orange"]);
    }

  return (
    <>
    <div>
        <h1>Add Item to Array in State</h1>
        <ul>
            {items.map((items,index)=>{
                return(
                    <li key={index}>{items}</li>
                )
            })}
        </ul>
        <button onClick={Additem}>Add Item</button>
    </div>
    </>
  )
}

export default Array_assign2