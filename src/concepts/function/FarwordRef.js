import React, { useRef, forwardRef } from "react";

const InputComponent = forwardRef((props, ref) => {
  console.log("inputRef", ref);
  return <input ref={ref} type="text" {...props} />;
});

function FarwordRef() {
  const inputRef = useRef();

  const focusInput = () => {
    inputRef.current.focus();
  };
  console.log("inputRef", inputRef);
  return (
    <div>
      <InputComponent ref={inputRef} placeholder="Type here..." />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

export default FarwordRef;
