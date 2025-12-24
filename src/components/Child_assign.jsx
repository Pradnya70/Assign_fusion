//2) Child Re-renders When Parent Updates – Fix It

import React from "react";

const Child = React.memo(({ count }) => {
  console.log("Child rendered");
  return <h2>Count: {count}</h2>;
});

export default Child;
