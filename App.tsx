import {Route, Routes, Navigate} from 'react-router-dom'

import { TodoList } from './src/exercises/01-todo-app/modules/TodoList/components/TodoList/TodoList';
import Form  from './src/exercises/02-input-usestate/Form/Form';
import { MainPage } from './src/exercises/03-useEffect/MainPage'
import UseRef from './src/exercises/04-useRef/UseRef'
import CustomHooks from './src/exercises/05-customHooks/CustomHooks'
import UseContext from './src/exercises/06-useContext/UseContext'
import MyHoc from './src/exercises/07-hoc/myHoc'
import CompoundComponents from './src/exercises/08-compound-components/CompoundComponents'
import Counter from './src/exercises/09-memo-func/Counter'
import Portal from './src/exercises/10-portal/Portal'
import DefferedTransitionComponent from './src/exercises/11-transition-deffered-value/DefferedTransitionComponent'

const App = () => {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<Navigate to="/todo"/>}/>

        <Route path='todo' element={<TodoList/>}/>
        <Route path='control' element={<Form/>}/>
        <Route path='useEffect' element={<MainPage/>}/>
        <Route path='useRef' element={<UseRef/>}/>
        <Route path='customHooks' element={<CustomHooks/>}/>
        <Route path='useContext' element={<UseContext/>}/>
        <Route path='hoc' element={<MyHoc/>}/>
        <Route path='compoundComponents' element={<CompoundComponents/>}/>
        <Route path='memoFuncs' element={<Counter/>}/>
        <Route path='portal' element={<Portal/>}/>
        <Route path='defferedValue' element={<DefferedTransitionComponent/>}/>
      </Routes>
    </div>
  );
};

export default App;
