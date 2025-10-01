import React, { createContext, useContext } from "react";

// Create context

const UserContext = createContext();
const data = { name: "Nikhil" };

const UseContext = () => {
  return (
    <UserContext.Provider value={data}>
      <ChildComp />
    </UserContext.Provider>
  );
};

const ChildComp = () => {
  const user = useContext(UserContext);
  return <div>{user.name}</div>;
};

export default UseContext;
