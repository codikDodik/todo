import React, { useState } from "react";
import Modal from "./Modal";

const Header = ({ setCounter, counter }) => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const onClose = () => {
    setIsModalOpen(false);
  };

  const onDecrement = () => {
    if (counter <= 0) {
      setIsModalOpen(true);
    } else {
      setCounter((prev) => prev - 1);
    }
  };

  return (
    <div style={{ position: "relative" }}>
      <h1>Привет всем!</h1>
      <button onClick={() => setCounter((prev) => prev + 1)}>+</button>
      <button onClick={onDecrement}>-</button>
      {isModalOpen && (
        <Modal onClose={onClose}>
          <h2>Внимание!!!</h2>
          <p>Счетчик не может быть меньше 0</p>
        </Modal>
      )}
    </div>
  );
};

export default Header;
