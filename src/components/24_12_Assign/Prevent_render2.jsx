import React from "react";


const UserList = React.memo(({ users, onClick }) => {
  console.log("UserList rendered");

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id} onClick={onClick}>
          {user.name}
        </li>
      ))}
    </ul>
  );
});
export default UserList;