import { useEffect } from "react";
const withLogger = (WrappedComponent) => {
  return function EnhancedComp(props) {
    useEffect(() => {
      console.log("Mounted with props:", props);
    }, [props]);
    return <WrappedComponent {...props} />;
  };
};

export default withLogger;
