import './style.scss';
import { useState } from 'react'
import Add from '@/assets/icons/add.svg?react';
import { AddEditTaskModal } from '@/modules/AddEditTaskModal/components/AddEditTaskModal/AddEditTaskModal';
import { Button } from '@/components/Button/Button';
import { DeleteModal } from '../../../DeleteModal/components/DeleteModal/DeleteModal';
import { TaskCard } from '../TaskCard/TaskCard';
import { taskList } from '@/serverData/taskList';

export const TodoList = () => {

const [openEditMenu, setOpenEditMenu] = useState(false)
const [openDeleteMenu, setOpenDeleteMenu] = useState(false)
  return (
    <>
      <div className="page-wrapper">
        <div className="top-title">
          <h2>Список задач</h2>
          <Button title="Добавить задачу" icon={<Add />} onClick={() => console.log('smth')} />
        </div>
        <div className="task-container">
          {taskList.map((task) => (
            <TaskCard task={task} />
          ))}
        </div>
      </div>
      {openEditMenu && (<AddEditTaskModal onClose={() => console.log('smth')}/>)}
      {openDeleteMenu && <DeleteModal />}
    </>
  );
};
