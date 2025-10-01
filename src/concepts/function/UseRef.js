import { useRef } from "react";

const arr = ["otp1", "otp2", "otp3", "otp4", "otp5", "otp6"];

const UseRef = () => {
  const ref = useRef({});

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (value && index < arr.length - 1) {
      ref.current[arr[index + 1]].focus();
    }
  };

  const handleBack = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      ref.current[arr[index - 1]].focus();
    }
  };

  const onSubmit = () => {
    console.log("value", ref.current);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
      }}
    >
      <div style={{ display: "flex", flexDirection: "row" }}>
        {arr &&
          arr?.map((item, index) => {
            return (
              <div
                key={index}
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  display: "flex",
                }}
              >
                <input
                  ref={(val) => (ref.current[item] = val)}
                  maxLength={1}
                  name={item}
                  style={{
                    width: 40,
                    height: 40,
                    margin: 5,
                    textAlign: "center",
                    border: "1px solid #6495ed",
                  }}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleBack(e, index)}
                />
              </div>
            );
          })}
      </div>
      <div style={{ marginTop: 10 }}>
        <button
          style={{
            height: 40,
            width: 180,
            borderRadius: 5,
            border: "1px solid #6495ed",
            backgroundColor: "#6495ed",
          }}
          onClick={() => onSubmit()}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default UseRef;
