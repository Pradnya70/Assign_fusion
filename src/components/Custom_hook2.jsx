import React from 'react'
import useFetch from './Custom_hook'

const Custom_hook2 = () => {
     const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

   if (loading) {
    return <p>Loading...</p>;
    }
    if (error) {
    return <p>Error: {error}</p>;
    }

  return (
    <h2>Fetched Users List:
      <ul>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
    </h2>
  )
}

export default Custom_hook2