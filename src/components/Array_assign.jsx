//1)Render an Array of Objects in React

import React from "react";

const Array_assign = () => {
  const users = [
    { id: 1, name: "Pradnya", age: 24, city: "Pune" },
    { id: 2, name: "Sayali", age: 25, city: "Mumbai" },
    { id: 3, name: "Snehal", age: 23, city: "Banglore" },
    { id: 4, name: "Pooja", age: 22, city: "Chennai" },
  ];

  return (
    <>
      <div>
        <h1>Users List</h1>
        <ul>
          {users.map((user) => {
            return (
              <li key={user.id}>
                {user.id} - {user.name} - {user.age} - {user.city}
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default Array_assign;
