import TodoItem from "./TodoItem";

const TodoList = ({
  todos,
  filterPriority,
  onOpenModal,
  onCheck,
  onDeleteTodo,
}) => {
  return (
    <div id="task-list">
      {todos.map((todo) => {
        if (todo.priority === filterPriority || filterPriority === "all") {
          return (
            <TodoItem
              key={todo.id}
              todo={todo}
              onOpenModal={onOpenModal}
              onCheck={onCheck}
              onDeleteTodo={onDeleteTodo}
            />
          );
        }
      })}
    </div>
  );
};

export default TodoList;
