import React, { useCallback, useMemo, useState } from "react";

const options = [
  { id: 0, label: "Nikhil", value: "Nikhil Karanam" },
  { id: 1, label: "Priya", value: "Gnana Priya" },
  { id: 2, label: "Sreeja", value: "Sreeja Priya" },
];

const DropDown = () => {
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);

  const handleChange = (e) => {
    setValue(e.target.value);
    setOpen(true);
  };

  const handleSelect = useCallback((val) => {
    setValue(val);
    setOpen(false);
  }, []);

  return (
    <div style={{ position: "relative", width: 220 }}>
      <input
        value={value}
        onChange={handleChange}
        placeholder="Search name..."
        style={{
          width: "100%",
          padding: "8px 10px",
          borderRadius: 6,
          border: "1px solid #ccc",
          outline: "none",
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)} // Delay close for click
      />

      {open && (
        <DropDownComp options={options} value={value} onSelect={handleSelect} />
      )}
    </div>
  );
};

export default DropDown;

const DropDownComp = React.memo(({ options, value, onSelect }) => {
  const filteredOptions = useMemo(() => {
    if (value.trim() !== "") {
      return options.filter((item) =>
        item.label.toLowerCase().includes(value.toLowerCase())
      );
    }
    return options;
  }, [value, options]);

  return (
    <div style={styles.dropDownBox}>
      {filteredOptions.length > 0 ? (
        filteredOptions.map((item) => (
          <div
            key={item.id}
            style={styles.option}
            onMouseDown={() => onSelect(item.label)} // use onMouseDown to avoid blur
          >
            {item.label}
          </div>
        ))
      ) : (
        <div style={styles.noData}>No data found</div>
      )}
    </div>
  );
});

const styles = {
  dropDownBox: {
    position: "absolute",
    top: "100%",
    left: 0,
    width: "100%",
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    borderRadius: 6,
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    marginTop: 4,
    maxHeight: 150,
    overflowY: "auto",
    zIndex: 10,
  },
  option: {
    padding: "8px 10px",
    cursor: "pointer",
  },
  noData: {
    padding: "8px 10px",
    color: "#888",
    fontStyle: "italic",
  },
};
