import { useState } from "react";

const withClickTracker = (WrappedComponent) => {
  return function ClickTrackerHOC(props) {
    const [count, setCount] = useState(0);

    return (
      <WrappedComponent
        {...props}
        count={count}
        increment={() => setCount(count + 1)}
      />
    );
  };
};

export default withClickTracker;
