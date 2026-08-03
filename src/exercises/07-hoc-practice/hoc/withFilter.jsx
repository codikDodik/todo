import { useState, useEffect } from "react";

export function withFilter(Component, propFilter) {
  return function (props) {
    const { todos, ...otherProps } = props;
    const [enteredSearchValue, setEnteredSearchValue] = useState("");
    const [activeSearchValue, setActiveSearchValue] = useState("");

    const availableItems = activeSearchValue
      ? todos.filter((item) => RegExp(activeSearchValue, "i").test(item[propFilter]))
      : todos;

    useEffect(() => {
      const handler = setTimeout(() => {
        setActiveSearchValue(enteredSearchValue);
      }, 300);

      return () => {
        clearTimeout(handler);
      };
    }, [enteredSearchValue]);

    return (
      <Component
        todos={availableItems}
        enteredSearchValue={enteredSearchValue}
        setEnteredSearchValue={setEnteredSearchValue}
        {...otherProps}
      />
    );
  };
}
