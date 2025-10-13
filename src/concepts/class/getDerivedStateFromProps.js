import React from "react";

class Example extends React.Component {
  constructor(props) {
    super(props);
    // Initialize state from props
    this.state = {
      inputValue: props.initialValue,
    };
  }

  // Derived state: update only if prop changed and user hasn't edited input
  static getDerivedStateFromProps(nextProps, prevState) {
    if (nextProps.initialValue !== prevState.inputValue) {
      return { inputValue: nextProps.initialValue };
    }
    return null;
  }

  // Handle user input
  handleChange = (e) => {
    this.setState({ inputValue: e.target.value });
  };

  render() {
    return (
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h2>Derived State Example</h2>
        <input
          type="text"
          value={this.state.inputValue}
          onChange={this.handleChange}
          style={{ padding: "5px", fontSize: "16px" }}
        />
        <p>Current input value: {this.state.inputValue}</p>
      </div>
    );
  }
}

// Usage example
class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = { value: "Hello" };
  }

  // Simulate prop change
  changeValue = () => {
    this.setState({ value: "New Value from Parent" });
  };

  render() {
    return (
      <div>
        <Example initialValue={this.state.value} />
        <button
          onClick={this.changeValue}
          style={{ marginTop: "10px", padding: "5px 10px" }}
        >
          Change Prop
        </button>
      </div>
    );
  }
}

export default App;
