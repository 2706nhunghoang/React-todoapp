import { useState } from "react";
import { validateTodo } from "../utils/validation";

const initialTodoDetail = {
  id: null,
  title: "",
  category: "",
  priority: "medium",
  dueDate: "",
  isCompleted: false,
};

const TodoForm = ({ currentData, isOpen, onClose, onDeleteTodo, onSave }) => {
  const [todoDetail, setTodoDetail] = useState({
    ...initialTodoDetail,
    ...currentData,
  });

  const handleCloseModal = () => {
    setTodoDetail(initialTodoDetail);
    setErrors({});
    onClose();
  };

  const [errors, setErrors] = useState({});

  const handleSave = () => {
    const validationErrors = validateTodo(todoDetail);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      onSave(todoDetail);
      handleCloseModal();
    }
  };

  const handleDelete = () => {
    onDeleteTodo(todoDetail.id);
    handleCloseModal();
  };

  const inputClass =
    "w-full bg-[#252525] border border-[#333333] text-white p-3 rounded-lg outline-none text-sm transition-colors duration-300 focus:border-[#4caf50]";
  const baseTagClass =
    "py-1 px-2.5 rounded-md font-semibold text-xs inline-block cursor-pointer transition-colors duration-300 ";
  const activeClass = "bg-[#4caf50] !text-white ";

  return (
    <div
      className={`fixed inset-0 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm flex justify-center items-center z-[1000] transition-all duration-300 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
    >
      <div
        className={`bg-[#1e1e1e] w-full max-w-[420px] p-7 rounded-xl transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${isOpen ? "translate-y-0" : "translate-y-5"}`}
      >
        <h2 className="mb-5 text-[20px] font-bold">Thêm task mới</h2>

        <div className="mb-5">
          <label htmlFor="title" className="block text-sm text-[#a0a0a0] mb-2">
            Tên task
          </label>
          <input
            type="text"
            className={inputClass}
            id="title"
            placeholder="Nhập tên công việc..."
            value={todoDetail.title}
            onChange={(e) =>
              setTodoDetail({ ...todoDetail, title: e.target.value })
            }
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title}</p>
          )}
        </div>
        <div className="mb-5">
          <label
            htmlFor="description"
            className="block text-sm text-[#a0a0a0] mb-2"
          >
            Mô tả
          </label>
          <textarea
            type="text"
            id="description"
            className={inputClass}
            rows="4"
            placeholder="Nhập mô tả..."
            value={todoDetail.description}
            onChange={(e) =>
              setTodoDetail({ ...todoDetail, description: e.target.value })
            }
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>

        <div className="mb-5">
          <label
            htmlFor="priority"
            className="block text-sm text-[#a0a0a0] mb-2"
          >
            Mức độ ưu tiên
          </label>
          <div className="flex gap-2 flex-wrap">
            <button
              type="button"
              className={`${baseTagClass} ${todoDetail.priority === "high" ? activeClass : "bg-[rgba(255,82,82,0.15)] text-[#ff5252]"}`}
              onClick={() => setTodoDetail({ ...todoDetail, priority: "high" })}
            >
              High
            </button>
            <button
              type="button"
              className={`${baseTagClass} ${todoDetail.priority === "medium" ? activeClass : "bg-[rgba(255,183,77,0.15)] text-[#ffb74d]"}`}
              onClick={() =>
                setTodoDetail({ ...todoDetail, priority: "medium" })
              }
            >
              Medium
            </button>
            <button
              type="button"
              className={`${baseTagClass} ${todoDetail.priority === "low" ? activeClass : "bg-[rgba(100,181,246,0.15)] text-[#64b5f6]"}`}
              onClick={() => setTodoDetail({ ...todoDetail, priority: "low" })}
            >
              Low
            </button>
          </div>
        </div>

        <div className="mb-5">
          <label
            htmlFor="dueDate"
            className="block text-sm text-[#a0a0a0] mb-2"
          >
            Deadline
          </label>
          <input
            type="date"
            id="dueDate"
            className={inputClass}
            value={todoDetail.dueDate}
            placeholder="dd/mm/yyyy"
            onChange={(e) =>
              setTodoDetail({ ...todoDetail, dueDate: e.target.value })
            }
          />
          {errors.dueDate && (
            <p className="text-red-500 text-xs mt-1">{errors.dueDate}</p>
          )}
        </div>

        <div className="mb-5">
          <label
            htmlFor="category"
            className="block text-sm text-[#a0a0a0] mb-2"
          >
            Nhãn công việc
          </label>
          <div className="flex gap-2 flex-wrap">
            <input
              type="text"
              id="category"
              className={inputClass}
              value={todoDetail.category}
              placeholder="Nhập nhãn..."
              onChange={(e) =>
                setTodoDetail({ ...todoDetail, category: e.target.value })
              }
            />
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">{errors.category}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8">
          {currentData && (
            <button
              type="button"
              className="bg-[#252525] border border-[#333333] text-[#a0a0a0] py-2 px-3.5 rounded-lg cursor-pointer hover:border-[#a0a0a0] hover:text-white transition-all text-sm"
              onClick={handleDelete}
            >
              Xóa
            </button>
          )}
          <button
            type="button"
            className="bg-[#252525] border border-[#333333] text-[#a0a0a0] py-2 px-3.5 rounded-lg cursor-pointer hover:border-[#a0a0a0] hover:text-white transition-all text-sm"
            onClick={handleCloseModal}
          >
            Hủy
          </button>
          <button
            type="button"
            className="bg-[#4caf50] text-white border border-[#4caf50] py-2 px-3.5 rounded-lg cursor-pointer hover:bg-[#43a047] hover:border-[#43a047] transition-all text-sm"
            onClick={handleSave}
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoForm;
