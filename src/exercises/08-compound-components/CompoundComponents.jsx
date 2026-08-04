import React from "react";
import { Tip } from "./components/Tip";

const CompoundComponents = () => {
  return (
    <div>
      <Tip>
        <Tip.Trigger>Наведи</Tip.Trigger>
        <Tip.Content>Подсказка</Tip.Content>
      </Tip>
    </div>
  );
};

export default CompoundComponents;
