import './App.scss';
import { TodoList } from './modules/TodoList/components/TodoList/TodoList';

const App = () => {
  return (
    <div className="container">
      <TodoList />
    </div>
  );
};

export default App;
