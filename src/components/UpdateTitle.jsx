import { useState, useEffect } from "react";

function UpdateTitle() {
  const [count, setCount] = useState(0);

  const handleAdd = () => {
    setCount(count + 1);
  };

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <>
      <h1>Count:{count}</h1>
      <p>Count to update title</p>
      <button onClick={handleAdd}>Increase</button>
    </>
  );
}

export default UpdateTitle;
