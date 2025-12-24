//Update Nested Object in React State
import React from 'react'
import { useState } from 'react';

const Update_nestedObject = () => {
    const [user, setUser] = useState({
    name: "Pradnya",
    address: {
      city: "Pune",
      pincode: "411001"
    }
  });


  const updateCity =()=>{
    setUser((prevUser) => ({
        ...prevUser,
        address: {
            ...prevUser.address,
            city: "Mumbai"
        }
    }));

  }

  return (
    <div>
        <h1>Update Nested Object in React State</h1>
        <h2>{user.name}</h2>
        <h3>{user.address.city} - {user.address.pincode}</h3>
        <button onClick={updateCity}>Update city</button>

    </div>
  )
}

export default Update_nestedObject