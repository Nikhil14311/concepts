import React, { Profiler, useState } from "react";

function Child({ count }) {
  return <div>Count: {count}</div>;
}

function ProfilerComp() {
  const [count, setCount] = useState(0);

  const onRenderCallback = (
    id, // Profiler id
    phase, // "mount" or "update"
    actualDuration, // time spent rendering this update
    baseDuration, // estimated render time if no memoization
    startTime, // when render started
    commitTime, // when React committed updates to DOM
    interactions // Set of interactions during this update
  ) => {
    console.log({
      id,
      phase,
      actualDuration,
      baseDuration,
      startTime,
      commitTime,
      interactions,
    });
  };

  return (
    <Profiler id="Counter" onRender={onRenderCallback}>
      <div>
        <Child count={count} />
        <button onClick={() => setCount(count + 1)}>Increment</button>
      </div>
    </Profiler>
  );
}

export default ProfilerComp;
