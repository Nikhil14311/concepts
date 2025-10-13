import React, { createContext, useContext } from "react";
export const UserContext = createContext();

const Theme = () => {
  const { theme, setTheme } = useContext(UserContext);
  console.log("theme", theme);
  const changeTheme = () => {
    setTheme(theme === "white" ? "dark" : "white");
  };
  const darkTheme = {
    backgroundColor: "#000000",
    color: "#FFFFFF",
    height: "50vh",
    width: "100%",
  };
  const lightTheme = {
    backgroundColor: "#FFFFFF",
    color: "#000000",
    height: "50vh",
    width: "100%",
  };

  return (
    <div style={theme === "white" ? { ...lightTheme } : { ...darkTheme }}>
      <button onClick={() => changeTheme()}>Change theme</button>
    </div>
  );
};

export default Theme;
