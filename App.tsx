import './App.scss';
import {Route, Routes, Navigate} from 'react-router-dom'

import { TodoList } from './src/exercises/01-todo-app/modules/TodoList/components/TodoList/TodoList';
import Form  from './src/exercises/02-input-usestate/Form/Form';
const App = () => {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<Navigate to="/todo"/>}/>

        <Route path='todo' element={<TodoList/>}/>
        <Route path='control' element={<Form/>}/>
      </Routes>
    </div>
  );
};

export default App;
