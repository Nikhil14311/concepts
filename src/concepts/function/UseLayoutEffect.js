import React, { useEffect, useLayoutEffect, useRef } from "react";

const UseLayoutEffect = () => {
  const ref = useRef();
  useEffect(() => {
    ref.current.style.background = "green";
  }, []);

  useLayoutEffect(() => {
    ref.current.style.background = "red";
  }, []);

  return (
    <div
      ref={ref}
      style={{ width: "100%", height: "100vh", background: "green" }}
    >
      useLayoutEffect
    </div>
  );
};

export default UseLayoutEffect;

// Description
// useLayoutEffect is used to handle the dimenstions, positions, stylings, animations before browser paints.
// useEffect is used to handle the side effects of React and it will trigger after browser paints.
// useLayoutEffect is triggered before browser paints after DOM mutation.
