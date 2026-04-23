import classNames from 'classnames';
// import {useEffect, useState} from 'react'
import Close from '@/assets/icons/close.svg?react';
import { Button } from '@/components/Button/Button';
import { Input } from '@/components/Input/Input';
import { Modal } from '@/components/Modal/Modal';
// import {taskList} from '@/serverData/taskList'
import './style.scss';
import { Prioroty } from '@/types';
import {PriorotyLabels} from '@/types'

type AddEditTaskModalProps = {
  onClose: () => void;
  // onSave: (task: { id: string; title: string; priority: Prioroty }) => void;
}

export const AddEditTaskModal = ({onClose}: AddEditTaskModalProps) => {
  

  return (
    <Modal>
      <form>
        <div className="add-edit-modal">
          <div className="flx-between">
            <span className="modal-title">Добавить задачу</span>
            <Close className="cp" onClick={onClose} />
          </div>
          <Input
            label="Задача"
            placeholder="Введите текст.."
            name="title"
          />
          <div className="modal-priority">
            <span>Приортитет</span>
            <ul className="priority-buttons">
              {[Prioroty.HIGH, Prioroty.MEDIUM, Prioroty.LOW].map((priority) => (
                <li
                  key={priority}
                  className={classNames(`${priority}-selected`, priority)}
                >
                  {PriorotyLabels[priority]}
                </li>
              ))}
            </ul>
          </div>
          <div className="flx-right mt-50">
            <Button title='Добавить' />
          </div>
        </div>
      </form>
    </Modal>
  );
};
