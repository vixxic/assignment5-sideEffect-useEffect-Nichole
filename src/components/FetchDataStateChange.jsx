import { useState, useEffect } from "react";

function FetchDataStateChange() {
  const [category, setCategory] = useState("posts");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/${category}`)
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      });
  }, [category]); // 🔥 re-fetch when category changes

  return (
    <>
      <h2>Category: {category}</h2>

      <button onClick={() => setCategory("posts")}>Posts</button>
      <button onClick={() => setCategory("users")}>Users</button>
      <button onClick={() => setCategory("comments")}>Comments</button>

      {loading && <p>Loading...</p>}

      <ul>
        {data.slice(0, 5).map((item) => (
          <li key={item.id}>{JSON.stringify(item)}</li>
        ))}
      </ul>
    </>
  );
}

export default FetchDataStateChange;
