//3)Remove an Item from an Array in State

import React from "react";
import { useState } from "react";

const Array_assign3 = () => {
  const [items, setItems] = useState([
    { id: 1, name: "Pradnya" },
    { id: 2, name: "Sayali" },
    { id: 3, name: "Snehal" },
    { id: 4, name: "Pooja" }
  ]);

  const removeItem = (id) => {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
  };
  return (
    <>
      <div>
        <h1>Remove Item from Array in State</h1>
        <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => removeItem(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
      </div>
    </>
  );
};

export default Array_assign3;
