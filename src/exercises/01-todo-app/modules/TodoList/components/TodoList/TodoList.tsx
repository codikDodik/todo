import './style.scss';
import { useState } from 'react'
import Add from '@/exercises/01-todo-app/assets/icons/add.svg?react';
import { AddEditTaskModal } from '@/exercises/01-todo-app/modules/AddEditTaskModal/components/AddEditTaskModal/AddEditTaskModal';
import { Button } from '@/exercises/01-todo-app/components/Button/Button';
import { DeleteModal } from '../../../DeleteModal/components/DeleteModal/DeleteModal';
import { TaskCard } from '../TaskCard/TaskCard';
import { taskList } from '@/exercises/01-todo-app/serverData/taskList';
import {Task} from '@/exercises/01-todo-app/serverData/taskList'

export const TodoList = () => {
// console.log('smth')
const [openEditMenu, setOpenEditMenu] = useState(false)
const [editingTask, setEditingTask] = useState<Task | null>(null)

const [openDeleteMenu, setOpenDeleteMenu] = useState(false)
const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null)

const [tasks, setTasks] = useState(taskList)

const handleSave = (task: Task) => {
  setTasks(prev => {
    const exists = prev.some(t => t.id === task.id)

    if (exists) {
      return prev.map(t =>
        t.id === task.id ? task : t
      )
    }

    return [task, ...prev]
  })
}

const handleDelete = (id: string) => {
  setTasks(prev => prev.filter(task => task.id !== id))
}

  return (
    <>
      <div className="page-wrapper">
        <div className="top-title">
          <h2>Список задач</h2>
          <Button title="Добавить задачу" icon={<Add />} onClick={() => setOpenEditMenu(true)} />
        </div>
        <div className="task-container">
          {tasks.map((task) => (
            <TaskCard task={task}  
            onEdit={(task) => 
              {setEditingTask(task) 
              setOpenEditMenu(true)}} 
            onDelete={(id) => 
              {setDeletingTaskId(id)
              setOpenDeleteMenu(true)}}/>
          ))}
        </div>
      </div>
      {openEditMenu && (<AddEditTaskModal task={editingTask} onClose={() => setOpenEditMenu(false)} onSave={handleSave} 
      onDeleteEdit={() => setEditingTask(null)}/>)}
      {openDeleteMenu && <DeleteModal onClose={() => setOpenDeleteMenu(false)} 
      onConfirm={() => {
        if (deletingTaskId) {
          handleDelete(deletingTaskId)
        }

        setOpenDeleteMenu(false)
        setDeletingTaskId(null)
      }}/>}
    </>
  );
};
