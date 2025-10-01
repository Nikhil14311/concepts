import { useReducer } from "react";

const initialState = {
  firstName: "",
  lastName: "",
};

const reducer = (state, action) => {
  switch (action.type) {
    case "commonUpdate":
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};

const UseReducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  console.log("state", state);
  const onHandleChange = (e, name) => {
    e.preventDefault();
    let tempState = state;
    tempState[name] = e.target.value;
    dispatch({
      type: "commonUpdate",
      payload: tempState,
    });
  };

  return (
    <center>
      <input
        name="firstName"
        value={state.firstName}
        onChange={(e) => onHandleChange(e, "firstName")}
      />{" "}
      <br />
      <input
        name="firstName"
        value={state.lastName}
        onChange={(e) => onHandleChange(e, "lastName")}
      />{" "}
      <br />
      <button onClick={() => console.log("state", state)}>Submit</button>
    </center>
  );
};

export default UseReducer;
