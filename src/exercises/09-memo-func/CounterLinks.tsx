import { memo } from "react";

interface Props {
  linksText: {
    firstLink: string,
    secondLink: string
  },
  resetCounter: () => void
}

const CounterLinks = memo(
  ({ linksText, resetCounter }: Props) => {
    console.log("rerender counter links");
    return (
      <div>
        <button onClick={resetCounter}>очистить counter</button>
        <a href="https://reactjs.org">{linksText.firstLink} </a>
        {"|"}
        <a href="https://vitejs.org"> {linksText.secondLink}</a>
      </div>
    );
  },
);

export default CounterLinks;
