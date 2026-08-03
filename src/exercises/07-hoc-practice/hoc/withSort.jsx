import { useState } from "react";

export function withSort(Component) {
  return function (props) {
    const { todos, ...otherProps } = props;
    const [sortMode, setSortMode] = useState(null);

    const sortedItems = !sortMode
      ? todos
      : todos.slice().sort((a, b) => {
          if (sortMode === "asc" && a.propSort > b.propSort) {
            return 1;
          } else if (sortMode === "asc") {
            return -1;
          } else if (sortMode === "desc" && a.propSort > b.propSort) {
            return -1;
          } else {
            return 1;
          }
        });

    return (
      <Component
        todos={sortedItems}
        sortMode={sortMode}
        setSortMode={setSortMode}
        {...otherProps}
      />
    );
  };
}
