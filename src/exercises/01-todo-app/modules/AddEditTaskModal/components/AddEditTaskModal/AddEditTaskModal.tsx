import classNames from 'classnames';
// import {useEffect, useState} from 'react'
import Close from '@/exercises/01-todo-app/assets/icons/close.svg?react';
import { Button } from '@/exercises/01-todo-app/components/Button/Button';
import { Input } from '@/exercises/01-todo-app/components/Input/Input';
import { Modal } from '@/exercises/01-todo-app/components/Modal/Modal';
// import {taskList} from '@/exercises/01-todo-app/serverData/taskList'
import {Task} from '@/exercises/01-todo-app/serverData/taskList'
import './style.scss';
import { Prioroty } from '@/exercises/01-todo-app/types';
import { Status } from '@/exercises/01-todo-app/types';
import {PriorotyLabels} from '@/exercises/01-todo-app/types'
import { useState } from 'react';

type AddEditTaskModalProps = {
  task?: Task | null;
  onClose: () => void;
  onSave: (task: Task) => void;
  onDeleteEdit: () => void;
}

export const AddEditTaskModal = ({task, onClose, onSave, onDeleteEdit}: AddEditTaskModalProps) => {
  
  const [title, setTitle] = useState(task?.title ?? '')
  const [priority, setPriority] = useState(task?.priority ?? Prioroty.LOW)

  const handleSubmit = () => {

  onSave({
    id: task?.id ?? crypto.randomUUID(),
    title,
    priority,
    status: task?.status ?? Status.PROGRESS,
    progress: task?.progress ?? 0,
  })

  onClose()
  onDeleteEdit()
  }

  return (
    <Modal>
      <form>
        <div className="add-edit-modal">
          <div className="flx-between">
            <span className="modal-title">{task ? "Редактировать задачу" : "Добавить задачу"}</span>
            <Close className="cp" onClick={onClose} />
          </div>
          <Input
            label="Задача"
            placeholder="Введите текст.."
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className="modal-priority">
            <span>Приортитет</span>
            <ul className="priority-buttons">
              {[Prioroty.HIGH, Prioroty.MEDIUM, Prioroty.LOW].map((priority) => (
                <li
                  key={priority}
                  onClick={() => setPriority(priority)}
                  className={classNames(`${priority}-selected`, priority)}
                >
                  {PriorotyLabels[priority]}
                </li>
              ))}
            </ul>
          </div>
          <div className="flx-right mt-50">
            <Button title={task ? "Редактировать" : "Добавить"} onClick={handleSubmit}/>
          </div>
        </div>
      </form>
    </Modal>
  );
};
