import React, { Component } from "react";

class ChildComp extends Component {
  render() {
    return (
      <Container>
        <h1>Nikhil</h1>
      </Container>
    );
  }
}

export default ChildComp;

class Container extends Component {
  render() {
    return (
      <div className="container">
        {React.Children.map(this.props.children, (child) =>
          React.cloneElement(child, { style: { color: "red" } })
        )}
      </div>
    );
  }
}
