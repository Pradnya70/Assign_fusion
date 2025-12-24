

import React, { useState, useMemo } from "react";
import Child from "./Child_assign";


const Parent = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const memoCount = useMemo(() => count, [count]);

  console.log("Parent rendered");

  return (
    <div>
      <Child count={memoCount} />

      <button onClick={() => setCount(count + 1)}>
        Increment Count
      </button>

      <br />

      <input
        type="text"
        placeholder="Typing here..."
        onChange={(e) => setText(e.target.value)}
      />
      <p>Typed Text: {text}</p>

    </div>
  );
};

export default Parent;

