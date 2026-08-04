import { useCallback, useMemo, useState } from "react";
import CountInfo from "./CountInfo";
import CounterLinks from "./CounterLinks";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [firstLink, setFirstLink] = useState("React");
  const [secondLink, setSecondLink] = useState("Vite");

  const incrementCounter = () => {
    setCount((prev) => prev + 1);
  };

  const linksText = useMemo(() => ({
    firstLink,
    secondLink
  }), [firstLink, secondLink])

  const resetCounter = useCallback(() => {
    setCount(0)
  }, [])

  return (
    <div>
      <CounterLinks linksText={linksText} resetCounter={resetCounter}/>
      <CountInfo count={count} />
      <button onClick={incrementCounter}>Increment</button>
    </div>
  );
};

export default Counter;
