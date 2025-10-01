import React, { Component } from "react";

export default class LifeCycle extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  componentDidMount() {
    console.log("component mounted");
    this.setState({
      count: this.state.count + 1,
    });
  }

  componentDidUpdate() {
    console.log("Updated the count");
  }

  componentWillUnmount() {
    console.log("Removed from component");
  }

  render() {
    return <div>{this.state.count}</div>;
  }
}
