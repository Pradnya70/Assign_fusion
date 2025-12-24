//Prevent Re-render When Array Hasn’t Changed

import React, { useMemo, useState } from "react";
import UserList from "./Prevent_render2.jsx";

function Parent() {
  const [count, setCount] = useState(0);

  const users = useMemo(() => {
    return [
      { id: 1, name: "Rahul" },
      { id: 2, name: "Anita" }
    ];
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>

      <UserList users={users} />
    </>
  );
}

export default Parent;
