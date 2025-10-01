import React, { useRef, useState } from "react";

const Timer = () => {
  const [timer, setTimer] = useState(0);
  const timerRef = useRef();

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleClick = (name) => {
    if (name === "start") {
      timerRef.current = setInterval(() => {
        setTimer((prev) => {
          return prev + 1;
        });
      }, 1000);
    } else if (name === "stop") {
      resetTimer();
    } else {
      resetTimer();
      setTimer(0);
    }
  };

  console.log(timerRef.current);

  return (
    <div>
      <p>{timer}</p>
      <br />
      <button onClick={() => handleClick("start")}>Start</button>
      <button onClick={() => handleClick("stop")}>Stop</button>
      <button onClick={() => handleClick("reset")}>Reset</button>
    </div>
  );
};

export default Timer;
