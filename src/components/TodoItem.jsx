const TodoItem = ({ todo, onOpenModal, onCheck }) => {
  const handleOpenModal = () => {
    onOpenModal(todo);
  };

  const handleCheck = () => {
    onCheck(todo.id);
  };

  return (
    <div className="flex items-center p-4 bg-[#252525] border border-transparent rounded-xl mb-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#333333]">
      <label className="relative flex items-center cursor-pointer w-[22px] h-[22px] mr-4 select-none group">
        <input
          type="checkbox"
          className="peer absolute opacity-0 cursor-pointer w-0 h-0"
          checked={todo.isCompleted}
          onChange={handleCheck}
        />
        <span className="absolute top-0 left-0 h-[22px] w-[22px] border-2 border-[#a0a0a0] rounded-md transition-all duration-300 group-hover:border-white peer-checked:bg-[#4caf50] peer-checked:border-[#4caf50] after:content-[''] after:absolute after:hidden peer-checked:after:block after:left-[5px] after:top-[2px] after:w-[5px] after:h-[10px] after:border-white after:border-r-2 after:border-b-2 after:rotate-45"></span>
      </label>

      <div className="flex-1 flex flex-col gap-2">
        <h3
          className={`text-base font-medium transition-all duration-300 m-0 ${todo.isCompleted ? "line-through text-[#a0a0a0]" : ""}`}
        >
          {todo.title}
        </h3>
        {todo.description && (
          <p className="text-sm text-[#a0a0a0] m-0">{todo.description}</p>
        )}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="py-1 px-2.5 rounded-md font-medium text-xs inline-block bg-[#333333] text-white">
            {todo.category}
          </span>
          <span
            className={`text-xs ${todo.isCompleted ? "text-[#a0a0a0]" : "text-[#ffb74d]"}`}
          >
            {todo.dueDate}
          </span>
        </div>
      </div>

      <div
        className={`py-1 px-2.5 rounded-md font-semibold text-xs inline-block ml-2 ${todo.priority === "high" ? "bg-[rgba(255,82,82,0.15)] text-[#ff5252]" : todo.priority === "medium" ? "bg-[rgba(255,183,77,0.15)] text-[#ffb74d]" : "bg-[rgba(100,181,246,0.15)] text-[#64b5f6]"}`}
      >
        {todo.priority === "high"
          ? "Cao"
          : todo.priority === "medium"
            ? "Trung bình"
            : "Thấp"}
      </div>

      <button
        className="bg-transparent border-none text-[20px] py-1 px-2 leading-none cursor-pointer text-[#a0a0a0] rounded-md transition-colors duration-300 hover:bg-[#333333] hover:text-white ml-2"
        onClick={handleOpenModal}
      >
        ⋮
      </button>
    </div>
  );
};

export default TodoItem;
