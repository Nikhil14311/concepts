import { useMemo, useState } from "react";

const UseMemo = () => {
  const [amount, setAmount] = useState(0);
  const [value, setValue] = useState(0);

  return (
    <div>
      <ChildComp amount={amount} />
      <button onClick={() => setAmount(amount + 1)}>Click me</button>
      <button onClick={() => setValue(value + 1)}>Click Me</button>
    </div>
  );
};

const ChildComp = ({ amount }) => {
  const getValidAmount = useMemo(() => {
    return amount * 5;
  }, [amount]);
  console.log("executed", getValidAmount);
  return (
    <div>
      <p>Amount: {getValidAmount}</p>
    </div>
  );
};

export default UseMemo;
