import { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setcount] = useState(0);

  return (
    <div className="container">
      <p className="para">You clicked {count} times</p>
      <button
        className="btn"
        onClick={() => {
          setcount(count+1);
        }}
      >
        Click Me!
      </button>
    </div>
  );
};

export default Counter;
