import { Button } from '../../../../components/Button/Button';
import { Modal } from '../../../../components/Modal/Modal';
import './style.scss';

type DeleteModalProps = {
  onClose?: () => void;
  onConfirm?: () => void;
}

export const DeleteModal = ({onClose, onConfirm}: DeleteModalProps) => {
  return (
    <Modal>
      <div className="delete-modal">
        <p>Точно удалить задачу?</p>
        <div className="delete-modal__actions">
          <Button title="Удалить" onClick={onConfirm} />
          <Button title="Выйти" outline onClick={onClose} />
        </div>
      </div>
    </Modal>
  );
};
