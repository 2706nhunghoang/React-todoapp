const FilterBar = ({ onOpenModal, filterPriority, setFilterPriority }) => {
  const baseBtnClass =
    "border text-[#a0a0a0] py-2 px-3.5 rounded-lg cursor-pointer transition-all duration-300 text-sm ";
  const inactiveBtnClass =
    "bg-[#252525] border-[#333333] hover:border-[#a0a0a0] hover:text-white";
  const activeBtnClass =
    "bg-[#4caf50] text-white border-[#4caf50] hover:bg-[#43a047] hover:border-[#43a047]";

  return (
    <div className="flex justify-between items-center mb-6 gap-4 flex-wrap">
      <div className="flex items-center gap-3">
        <button
          className="bg-transparent border-none text-[#a0a0a0] cursor-pointer flex items-center transition-colors duration-300 hover:text-white"
          title="Filter & Sort"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
          </svg>
        </button>
        <div className="flex bg-[#252525] rounded-lg p-1 gap-1">
          <button
            className={`${baseBtnClass} ${filterPriority === "all" ? activeBtnClass : inactiveBtnClass}`}
            onClick={() => setFilterPriority("all")}
          >
            Tất cả
          </button>
          <button
            className={`${baseBtnClass} ${filterPriority === "high" ? activeBtnClass : inactiveBtnClass}`}
            onClick={() => setFilterPriority("high")}
          >
            Cao
          </button>
          <button
            className={`${baseBtnClass} ${filterPriority === "medium" ? activeBtnClass : inactiveBtnClass}`}
            onClick={() => setFilterPriority("medium")}
          >
            Trung bình
          </button>
          <button
            className={`${baseBtnClass} ${filterPriority === "low" ? activeBtnClass : inactiveBtnClass}`}
            onClick={() => setFilterPriority("low")}
          >
            Thấp
          </button>
        </div>
      </div>
      <button
        className={`${baseBtnClass} ${activeBtnClass}`}
        id="open-modal-btn"
        onClick={onOpenModal}
      >
        + Thêm task
      </button>
    </div>
  );
};

export default FilterBar;
