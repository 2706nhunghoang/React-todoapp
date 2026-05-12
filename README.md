# Bài Tập React

## Bài Tập 1

### Tại sao không sửa trực tiếp Props và States?

Khi sửa trực tiếp Props và State thì nó chỉ thay đổi giá trị trong vùng nhớ chứa giá trị của state chứ không thực sự thay đổi state. Giá trị cập nhật nhưng địa chỉ tham chiếu không đổi, nên khi React so sánh `newState === oldState` để quyết định re-render thì trả về `true`, dẫn đến UI không được cập nhật.

**Ví dụ state:**

![Ví dụ state](docs/assets/image1.png)

Cập nhật trực tiếp state trong `increaseAge` để tăng tuổi nhưng chỉ hiện tuổi đã tăng ở `console.log`.

**Ví dụ Prop:**

![Ví dụ prop](docs/assets/image2.png)

Cập nhật trực tiếp prop trong `addHobbyWrong` để thêm sở thích nhưng chỉ hiện ở `console.log`.

### Tầm quan trọng của key khi render list là gì?

Key khi render list giúp nhận diện từng phần tử trong một list qua mỗi lần render.

List có sự thay đổi thì key giúp nhận biết item nào:

- Bị xóa
- Thêm mới
- Đổi vị trí
- Giữ nguyên
- ...

Do đó key phải có giá trị unique và stable.

Nếu không có key:

- React dùng `index` làm định danh. Nếu danh sách thay đổi thứ tự như thêm đầu, xóa giữa, sort..., React không biết node nào di chuyển, nó cứ patch từng vị trí.
- State nội bộ như input value, checkbox, animation state bị gán nhầm cho item khác.
- React phải update nhiều DOM node hơn cần thiết.
- Animation/transition bị trigger sai item.

![Ví dụ key khi render list](docs/assets/image3.png)

### Sự khác nhau cập nhật state

#### Truyền giá trị trực tiếp `setState(newValue)` và truyền callback function `setState(prev => newValue)`

**Cơ chế setState hoạt động**

Gọi `setState()`: React không update state ngay. Nó đưa yêu cầu cập nhật vào update queue, tức hàng đợi cập nhật, gắn với component.

Batching, tức gom nhóm: nếu nhiều `setState` được gọi trong cùng một event handler hoặc lifecycle, React gom chúng lại để chỉ render một lần, giúp tiết kiệm hiệu năng.

Flush queue, tức thực thi hàng đợi: sau khi event handler kết thúc, React flush queue, tính state mới, trigger re-render và commit DOM.

State mới có trong lần render tiếp theo.

| Tiêu chí | `setState(newValue)` | `setState(prev => newValue)` |
| --- | --- | --- |
| Đọc state từ | Snapshot cũ do Closure | Tham số `prev` luôn là giá trị mới nhất |
| Khi có xuất hiện nhiều `setState` trong một sự kiện | `newState` là giá trị của lần `setState` cuối cùng | State được cập nhật lần lượt theo từng `setState` |

**Ví dụ:**

![Ví dụ setState](docs/assets/image4.png)

### Sự khác nhau giữa Function Component và Arrow Function Component

| Tiêu chí | Function Component | Arrow Function Component |
| --- | --- | --- |
| Cú pháp | `function MyComponent() { ... }` | `const MyComponent = () => { ... }` |
| Hoisting | Được hoisted. Có thể gọi hàm trước dòng khai báo mà không lỗi. | Không được hoisted. Do sử dụng `const`/`let`, phải khai báo trước khi sử dụng. |
| `this` binding | Có ngữ cảnh `this` riêng | Không có `this` riêng; nó mượn `this` từ phạm vi cha, tức Lexical this. |
| Debug (Stack Trace) | Hiển thị tên hàm rõ ràng, dễ tìm lỗi trong DevTools. | Thường hiển thị là anonymous hoặc tên biến, tùy thuộc vào trình biên dịch/minifier. |
| Export Default | Có thể viết: `export default function App() {}` | Phải tách riêng: `const App = ...; export default App;` |

## Bài Tập 2

- Link video demo: [Google Drive](https://drive.google.com/file/d/1C2lRGfHi1Tf2cXJS8y-XmFMcMpOwSOrq/view?usp=sharing)
- Link deploy: [Netlify](https://chipper-kelpie-59bbdb.netlify.app/)
