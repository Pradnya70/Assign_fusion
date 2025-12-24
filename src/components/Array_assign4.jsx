// 4)How Do You Handle Object State in React?

import React from "react";
import { useState } from "react";

const Array_assign4 = () => {
  const [user, setuser] = useState({
    name: "",
    age: 0,
    city: "",
  });

  const [submittedUser, setSubmittedUser] = useState(null);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setuser({
      ...user,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedUser(user);
  }

  return (
    <>
      <div>
        <h1>Handling Object State in React</h1>
        {/* <p>In React, object state can be managed using the useState hook. When updating the state, it's important to create a new object rather than mutating the existing one. This can be done using the spread operator to copy the existing properties and then overriding the specific properties that need to be updated.</p> */}
        <h2>User Form</h2>

        <input
          type="text"
            name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
        />

        <br />

        <input
          type="number"
            name="age"
          placeholder="Age"
          value={user.age}
          onChange={handleChange}
        />

        <br />

        <input
          type="text"
            name="city"
          placeholder="City"
          value={user.city}
          onChange={handleChange}
        />
        <br />
        <button onClick={handleSubmit}>Submit</button>

        
        {/* 
        <p>
          {user.name}  - {user.age} - {user.city}
        </p> */}

        {submittedUser && (
            
          <p>
            <h2>User Details</h2>
            {submittedUser.name} - {submittedUser.city} -{" "}
            {submittedUser.age}
          </p>
        )}
      </div>
    </>
  );
};

export default Array_assign4;
