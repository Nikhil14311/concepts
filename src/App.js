// import Class from "./concepts/class/Class";
// import LifeCycle from "./concepts/function/LifeCycle";
// import UseContext from "./concepts/function/UseContext";
// import UseRef from "./concepts/function/UseRef";
// import UseMemo from "./concepts/function/UseMemo";
// import UseCallback from "./concepts/function/UseCallback";
// import UseReducer from "./concepts/function/UseReducer";
// import CustomHook from "./concepts/function/CustomHook";
// import UseLayoutEffect from "./concepts/function/UseLayoutEffect";
// import withLogger from "./concepts/function/HOC";
// import DynamicComp from "./concepts/function/DynamicComp";
// import Api from "./Api";
// import Offline from "./concepts/function/Offline";

// import ProfilerComp from "./concepts/function/Profiler";
// import { useContext, useState } from "react";
// import Theme, { UserContext } from "./concepts/function/Theme";

// import HOC from "./concepts/class/HOC";
// import FarwordRef from "./concepts/function/FarwordRef";

// import DropDown from "./concepts/function/DropDown";

// import ChildComp from "./concepts/class/ChildrenComp";
// import ClassComp from "./concepts/class/Class";
// import LifeCycle from "./concepts/class/LifeCycle";
// import Timer from "./concepts/function/Timer";

// import Table from "./concepts/function/Table";

// import Recursive from "./concepts/function/Recursive";

// const Logger = withLogger(Details);

const App = () => {
  // const [theme, setTheme] = useState("white");
  return (
    <div>
      {/* <LifeCycle /> */}
      {/* <Class /> */}
      {/* <UseContext /> */}
      {/* <UseRef /> */}
      {/* <UseMemo /> */}
      {/* <UseCallback /> */}
      {/* <UseReducer /> */}
      {/* <CustomHook /> */}
      {/* <UseLayoutEffect /> */}
      {/* <Logger name={"Nikhil"} age={"25"} dob={"02/08/1998"} /> */}
      {/* <DynamicComp /> */}
      {/* <Api /> */}
      {/* <Offline /> */}
      {/* <Recursive /> */}
      {/* <Table /> */}
      {/* <Timer /> */}
      {/* <LifeCycle /> */}
      {/* <ClassComp /> */}
      {/* <ChildComp /> */}
      {/* <DropDown /> */}
      {/* <HOC /> */}
      {/* <FarwordRef /> */}
      {/* <ProfilerComp /> */}
    </div>
    // <UserContext.Provider value={{ theme, setTheme }}>
    //   <Theme />
    //   <ChildComp />
    // </UserContext.Provider>
  );
};

export default App;

// // function Details({ name, age, dob }) {
// //   return (
// //     <>
// //       <p>{name}</p>
// //       <p>{age}</p>
// //       <p>{dob}</p>
// //     </>
// //   );
// // }

// export const ChildComp = () => {
//   const { theme } = useContext(UserContext);
//   const darkTheme = {
//     backgroundColor: "#000000",
//     color: "#FFFFFF",
//     height: "50vh",
//     width: "100%",
//   };
//   const lightTheme = {
//     backgroundColor: "#FFFFFF",
//     color: "#000000",
//     height: "50vh",
//     width: "100%",
//   };

//   return (
//     <div style={theme === "white" ? { ...lightTheme } : { ...darkTheme }}>
//       <p>Child Component</p>
//     </div>
//   );
// };
