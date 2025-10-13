import React from "react";

class ClassComp extends React.Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
    this.Start = this.Start.bind(this);
    this.Stop = this.Stop.bind(this);
    this.Reset = this.Reset.bind(this);
  }

  Start() {
    clearInterval(this.interval);
    this.interval = setInterval(() => {
      this.setState({
        count: this.state.count + 1,
      });
    }, 1000);
  }

  Stop() {
    clearInterval(this.interval);
    this.interval = setInterval(() => {
      this.setState({
        count: this.state.count - 1,
      });
    }, 1000);
  }

  Reset() {
    this.setState({
      count: 0,
    });
    clearInterval(this.interval);
  }

  render() {
    console.log("this", this);
    return (
      <div>
        <ChildComp count={this.state.count} />
        <button onClick={() => this.Start()}>Start</button>
        <button onClick={() => this.Stop()}>Stop</button>
        <button onClick={() => this.Reset()}>Reset</button>
      </div>
    );
  }
}

class ChildComp extends React.Component {
  render() {
    return (
      <div>
        <p>{this.props.count}</p>
      </div>
    );
  }
}

export default ClassComp;
