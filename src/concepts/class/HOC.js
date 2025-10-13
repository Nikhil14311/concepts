import React from "react";

// Higher Order Component
const HOC = (WrappedComp) => {
  return class extends React.Component {
    render() {
      return <WrappedComp {...this.props} name="Nikhil" />;
    }
  };
};

export default HOC;
