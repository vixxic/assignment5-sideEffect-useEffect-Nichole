import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const handleAdd = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    console.log("Count Changed");
  }, [count]);

  return (
    <>
      <h1>Count:{count}</h1>
      <button onClick={handleAdd}>increase</button>
    </>
  );
}

export default Counter;
