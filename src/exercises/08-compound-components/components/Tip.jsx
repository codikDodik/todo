import { createContext } from "react";
import React, { useState } from "react";

const TipContext = createContext();

const Tip = (props) => {
  const [opened, setOpened] = useState(false);

  return (
    <TipContext.Provider value={{ opened, setOpened }}>
      {props.children}
    </TipContext.Provider>
  );
};

import Trigger from './Trigger'
import Content from './Content'

Tip.Trigger = Trigger
Tip.Content = Content

export { Tip, TipContext };
