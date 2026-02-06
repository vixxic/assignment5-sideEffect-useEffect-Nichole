import { useState, useEffect } from "react";

function Conditional() {
  const [active, setActive] = useState(false);

  const handleToggle = () => {
    setActive((a) => !a);
  };

  useEffect(() => {
    if (active) {
      console.log("Effect is running");
    }
  }, [active]);

  return (
    <>
      <button onClick={handleToggle}>{active ? "OFF" : "ON"}</button>
    </>
  );
}

export default Conditional;
