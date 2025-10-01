// import React, { useState, useCallback } from "react";

// function App() {
//   const [count, setCount] = useState(0);
//   const [text, setText] = useState("");

//   // 🔹 useCallback will memoize this function
//   const increment = useCallback(() => {
//     setCount((prev) => prev + 1);
//   }, []); // empty [] means the function never changes
//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       <button onClick={increment}>Increment</button>

//       <br />
//       <br />
//       <input
//         type="text"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//         placeholder="Type something..."
//       />
//       <p>You typed: {text}</p>
//     </div>
//   );
// }

// export default App;

// With child component
import { memo, useCallback, useState } from "react";

const UseCallback = () => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const increment = useCallback(() => {
    setCount(count + 1);
  }, [count]);
  return (
    <div>
      <p>{count}</p>
      <ChildComp onClick={increment} />
      <br />
      <br />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />
      <p>You typed: {text}</p>
    </div>
  );
};

const ChildComp = memo(({ onClick }) => {
  console.log("child rendered");
  return (
    <div>
      <button onClick={() => onClick()}>Click Me</button>
    </div>
  );
});

export default UseCallback;
