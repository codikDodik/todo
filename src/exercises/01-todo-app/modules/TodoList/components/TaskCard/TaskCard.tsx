import classNames from 'classnames';
import DeleteIcon from '@/exercises/01-todo-app/assets/icons/delete.svg?react';
import EditIcon from '@/exercises/01-todo-app/assets/icons/edit.svg?react';
import { CircularProgressBar } from '../../../../components/CircularProgressBar/CircularProgressBar';
import {Task} from '../../../../serverData/taskList'
import {PriorotyLabels, StatusLabels} from '@/exercises/01-todo-app/types'

import './style.scss';

type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export const TaskCard = (
  {task, onEdit, onDelete}: TaskCardProps
) => {
  const { id, title, priority, status, progress } = task;

  return (
    <div className="task-card" key={id}>
      <div className="flex w-100">
        <span className="task-title">Задача</span>
        <span className="task">{title}</span>
      </div>
      <div className="flex">
        <span className="priority-title">Приоритет</span>
        <span className={classNames(`priority--${priority}`, 'priority')}>
          {PriorotyLabels[priority]}
        </span>
      </div>
      <div className="task-status-wrapper">
        <button className={classNames(`status--${status}`, 'status')}>
          {StatusLabels[status]}
        </button>
      </div>
      <div className="progress">
        <CircularProgressBar
          strokeWidth={2}
          sqSize={24}
          percentage={progress}
        />
      </div>
      <div className="actions">
        <EditIcon className="mr-20 cp" onClick={() => onEdit(task)}/>
        <DeleteIcon className="cp" onClick={() => onDelete(task.id)}/>
      </div>
    </div>
  );
};
