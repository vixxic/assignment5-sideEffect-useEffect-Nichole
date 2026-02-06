import { useEffect } from "react";

function HelloEffect() {
  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  return <div>Hello Effect</div>;
}

export default HelloEffect;
