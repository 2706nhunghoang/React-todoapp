export const validateTodo = (data) => {
  const errors = {};
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // 1. Title: Bắt buộc, tối thiểu 3 ký tự
  if (!data.title || data.title.trim().length < 3) {
    errors.title = "Tên task phải có ít nhất 3 ký tự.";
  }

  // 2. Description: Tối đa 200 ký tự
  if (data.description && data.description.length > 200) {
    errors.description = "Mô tả không được vượt quá 200 ký tự.";
  }

  // 3. Priority: Phải nằm trong danh sách cho phép
  const validPriorities = ["low", "medium", "high"];
  if (!validPriorities.includes(data.priority)) {
    errors.priority = "Mức độ ưu tiên không hợp lệ.";
  }

  // 4. Category: Bắt buộc nhập
  if (!data.category || data.category.trim() === "") {
    errors.category = "Vui lòng nhập nhãn công việc.";
  }

  // 5. DueDate: Bắt buộc và không nhỏ hơn ngày hiện tại
  if (!data.dueDate) {
    errors.dueDate = "Vui lòng chọn ngày hết hạn.";
  } else {
    const selectedDate = new Date(data.dueDate);
    if (selectedDate < today) {
      errors.dueDate = "Ngày hết hạn không được nhỏ hơn ngày hiện tại.";
    }
  }

  return errors;
};
