import React, { useState } from "react";

const Toggle_Assign = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "pradnya", isActive: true },
    { id: 2, name: "ram", isActive: false },
    { id: 3, name: "shyam", isActive: true }
  ]);

  const toggleStatus = (id) => {
    const updatedUsers = users.map((user) =>
      user.id === id ? { ...user, isActive: !user.isActive } : user
    );
    setUsers(updatedUsers);
  };

  return (
    <div>
      <h1>Toggle Value in Array of Objects in React State</h1>

      {users.map((user) => (
        <div key={user.id}>
          {user.name} - {user.isActive ? "Active" : "Inactive"}
          <button onClick={() => toggleStatus(user.id)}>
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
};

export default Toggle_Assign;
