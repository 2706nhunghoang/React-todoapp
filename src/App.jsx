import { useState } from "react";
import { todoList } from "./constants/data";
import FilterBar from "./components/FilterBar";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [todos, setTodos] = useLocalStorage("MY_TODO_APP", todoList);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentData, setCurrentData] = useState(null);
  const [filterPriority, setFilterPriority] = useState("all");

  const completedCount = todos.filter((t) => t.isCompleted).length;
  const progressPercent = todos.length
    ? (completedCount / todos.length) * 100
    : 0;

  const handleCheck = (todoId) => {
    const updatedTodos = todos.map((t) =>
      t.id === todoId ? { ...t, isCompleted: !t.isCompleted } : t,
    );
    setTodos(updatedTodos);
  };

  const handleDeleteTodo = (todoId) => {
    const confirmDelete = confirm("Bạn có chắc chắn muốn xóa công việc này?");
    if (confirmDelete) {
      const newTodos = todos.filter((t) => t.id !== todoId);
      setTodos(newTodos);
    }
  };

  const handleOpenModal = (todo) => {
    setCurrentData(todo);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setCurrentData(null);
    setIsModalOpen(false);
  };

  const handleSaveTodo = (newTodo) => {
    if (newTodo.id) {
      const updatedTodos = todos.map((t) =>
        t.id === newTodo.id ? newTodo : t,
      );
      setTodos(updatedTodos);
    } else {
      const newTodoWithId = {
        ...newTodo,
        id: Date.now(),
      };
      const updatedTodos = [...todos, newTodoWithId];
      setTodos(updatedTodos);
    }
  };

  return (
    <div
      id="app"
      className="w-full max-w-[600px] bg-[#1e1e1e] rounded-xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
    >
      {/* Header Section */}
      <header className="mb-7">
        <h1 className="mb-1 text-3xl font-bold">Task Manager</h1>

        <div className="bg-[#252525] p-[18px] rounded-xl mb-7">
          <div className="flex justify-between mb-3 text-sm">
            <span>Tiến độ</span>
            <span>
              {completedCount}/{todos.length} hoàn thành
            </span>
          </div>
          <div className="h-2 bg-[#333333] rounded overflow-hidden">
            <div
              className="h-full bg-[#4caf50] transition-[width] duration-300 ease-in-out"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </header>

      {/* Filter Bar */}
      <FilterBar
        onOpenModal={() => setIsModalOpen(true)}
        filterPriority={filterPriority}
        setFilterPriority={(priority) => setFilterPriority(priority)}
      />

      {/* Task List Container */}
      <TodoList
        todos={todos}
        filterPriority={filterPriority}
        onOpenModal={(todo) => handleOpenModal(todo)}
        onCheck={(todoId) => handleCheck(todoId)}
        onDeleteTodo={(todoId) => handleDeleteTodo(todoId)}
      />

      {/* Add Task Modal */}
      <TodoForm
        key={currentData?.id ?? "new"}
        currentData={currentData}
        isOpen={isModalOpen}
        onSave={handleSaveTodo}
        onClose={handleCloseModal}
        onDeleteTodo={(todoId) => handleDeleteTodo(todoId)}
      />
    </div>
  );
}

export default App;
