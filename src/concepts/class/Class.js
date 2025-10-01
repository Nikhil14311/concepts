import React from "react";
class Class extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };

    this.increase = this.increase.bind(this);
  }

  // Normal method
  increase() {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    console.log("this", this);
    return (
      <div>
        <p>Count: {this.state.count}</p>
        {/* ❌ this.increase is undefined when button is clicked */}
        <button onClick={this.increase}>Increase</button>
      </div>
    );
  }
}

export default Class;
