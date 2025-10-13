import React, { useEffect, useState } from "react";

const LifeCycle = () => {
  const [username, setUsername] = useState("");
  console.log("data", useState());

  // Mounting Phase
  useEffect(() => {
    setUsername("Nikhil YT");
  }, []);

  // Updating Phase
  useEffect(() => {
    console.log("username is updated", username);
  }, [username]);

  // UnMounting Phase
  useEffect(() => {
    return () => {
      console.log("Component unmounted");
    };
  }, []);

  return <div>{username}</div>;
};

export default LifeCycle;
