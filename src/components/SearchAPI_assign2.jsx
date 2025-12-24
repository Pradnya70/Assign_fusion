import { useState, useEffect } from "react";
import Debounce from "./SearchAPI_assign";

const SearchAPI_assign2 = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const debouncedQuery = Debounce(query, 500);

  useEffect(() => {
    if (!debouncedQuery) {
      setResults([]);
      return;
    }

    console.log("API Call with:", debouncedQuery);

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        const filteredData = data.filter((user) =>
          user.name.toLowerCase().includes(debouncedQuery.toLowerCase())
        );
        setResults(filteredData); // ✅ store in state
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, [debouncedQuery]);

  return (
    <div>
      <h1>Search API Call After User Stops Typing</h1>

      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul>
        {results.length === 0 && debouncedQuery && (
          <li>No results found</li>
        )}

        {results.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchAPI_assign2;
