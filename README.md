# CSE391_DoVietHoang_2451170896_PBT09

## Thông tin sinh viên

- **Họ và tên:** Đỗ Việt Hoàng
- **MSSV:** 2451170896
- **Môn học:** CSE391 - Nền tảng phát triển Web
- **Chủ đề:** DOM Manipulation & Events

---

## Giới thiệu

Bài tập thực hành PBT09 tập trung vào thao tác DOM và xử lý sự kiện bằng JavaScript thuần (Vanilla JavaScript).

Các nội dung chính:

- DOM Tree
- Query Selectors
- DOM Manipulation
- Events & Event Bubbling
- Event Delegation
- LocalStorage
- Form Validation
- Accessibility
- Performance Optimization

---

## Cấu trúc thư mục

```text
CSE391_DoVietHoang_2451170896_PBT09/
│
├── answers.md
│
├── todo_app/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── product_catalog/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── form_validator/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── keyboard_app/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── screenshots/
│   ├── todo_app_1.png
│   ├── todo_app_2.png
│   ├── catalog_1.png
│   ├── catalog_2.png
│   ├── validator_1.png
│   ├── validator_2.png
│   ├── keyboard_1.png
│   └── keyboard_2.png
│
├── videos/
│   └── PBT09_DoVietHoang_2451170896.mp4
│
└── README.md
```

---

## Nội dung bài làm

### 1. answers.md

Bao gồm:

- Phần A — Đọc hiểu
- Phần C — Debug & Phân tích
- DOM Tree
- Query Selectors
- Event Bubbling
- XSS Security
- Event Delegation
- Performance Optimization

---

### 2. Todo App

Thư mục:

```text
todo_app/
```

#### Chức năng

- Thêm công việc mới
- Xóa công việc
- Đánh dấu hoàn thành
- Chỉnh sửa công việc
- Đếm số lượng công việc chưa hoàn thành
- Lọc All / Active / Completed
- Xóa tất cả công việc hoàn thành
- Lưu dữ liệu bằng LocalStorage

#### Kỹ thuật sử dụng

- addEventListener()
- createElement()
- appendChild()
- classList.toggle()
- Event Delegation
- LocalStorage API

---

### 3. Product Catalog

Thư mục:

```text
product_catalog/
```

#### Chức năng

- Render sản phẩm từ JavaScript Array
- Tìm kiếm realtime
- Lọc theo danh mục
- Sắp xếp theo nhiều tiêu chí
- Modal chi tiết sản phẩm
- Giỏ hàng với badge số lượng
- Dark Mode

#### Kỹ thuật sử dụng

- Dynamic DOM Rendering
- Array Methods
- Modal bằng JavaScript
- Theme Switching
- State Management cơ bản

---

### 4. Form Validator

Thư mục:

```text
form_validator/
```

#### Chức năng

- Validate tên
- Validate email bằng Regex
- Password Strength Meter
- Confirm Password
- Format số điện thoại tự động
- Disable Submit khi dữ liệu chưa hợp lệ
- Hiển thị Modal thành công

#### Kỹ thuật sử dụng

- Regular Expressions
- Input Events
- Real-time Validation
- Dynamic Feedback UI

---

### 5. Keyboard Accessibility App

Thư mục:

```text
keyboard_app/
```

#### Chức năng

##### Gallery

- Mũi tên trái/phải chuyển ảnh
- Phím số chuyển nhanh ảnh
- Space Play/Pause slideshow
- Escape đóng modal

##### Command Palette

- Ctrl + K mở thanh tìm kiếm
- Tìm kiếm command
- Enter để chọn command
- Escape để đóng

##### Accessibility

- Keyboard Navigation
- Focus Ring
- ARIA Labels

---

## Công nghệ sử dụng

- HTML5
- CSS3
- JavaScript ES6+
- Browser LocalStorage API
- Chrome DevTools

---

## Kiến thức JavaScript áp dụng

### DOM Manipulation

- querySelector()
- querySelectorAll()
- getElementById()
- createElement()
- appendChild()
- remove()
- classList

### Events

- click
- submit
- input
- dblclick
- keydown
- change

### Browser APIs

- LocalStorage
- Keyboard Events
- Focus Management

### Performance

- Event Delegation
- DocumentFragment
- Efficient DOM Updates

---

## Hướng dẫn chạy

Mỗi ứng dụng có thể chạy độc lập.

Mở file:

```text
index.html
```

trong từng thư mục:

```text
todo_app/
product_catalog/
form_validator/
keyboard_app/
```

Hoặc sử dụng VS Code + Live Server:

1. Mở project bằng VS Code
2. Chuột phải file index.html
3. Chọn Open with Live Server

---

## Screenshots

Các ảnh chụp màn hình được lưu trong:

```text
screenshots/
```

Bao gồm:

- Todo App
- Product Catalog
- Form Validator
- Keyboard App

Mỗi ứng dụng tối thiểu 2 ảnh.

---

## Video OBS

### Chủ đề

Mini Todo App từ đầu bằng DOM Manipulation.

### Nội dung thực hiện

- Tạo HTML Skeleton
- Query DOM Elements
- Form Submit Event
- preventDefault()
- createElement()
- appendChild()
- Toggle Completed
- Delete Todo
- Giải thích Event Handling
- Giải thích XSS Risk của innerHTML

### Demo cuối

- Thêm Todo
- Toggle Completed
- Xóa Todo
- Kiểm tra hoạt động của ứng dụng

Video được lưu trong:

```text
videos/
```

hoặc link video được ghi trong:

```text
answers.md
```

---

## Kiến thức đã áp dụng

### DOM

- DOM Tree
- DOM Selection
- DOM Traversal
- Dynamic DOM Creation

### Events

- Event Bubbling
- Event Delegation
- Event Propagation
- Keyboard Events

### Security

- innerHTML
- textContent
- XSS Prevention

### Storage

- LocalStorage Persistence

### Accessibility

- Keyboard Navigation
- Focus Management
- ARIA Labels

---

## Yêu cầu đã hoàn thành

- [x] answers.md
- [x] Todo App
- [x] Product Catalog
- [x] Form Validator
- [x] Keyboard Accessibility App
- [x] Screenshots
- [x] Video OBS
- [x] GitHub Repository
- [x] Tối thiểu 5 commits

---

## Kết luận

Qua bài tập PBT09, em đã hiểu rõ:

- Cách thao tác với DOM bằng JavaScript
- Cách xử lý sự kiện và Event Bubbling
- Kỹ thuật Event Delegation để tối ưu hiệu năng
- LocalStorage để lưu dữ liệu phía client
- Form Validation thời gian thực
- Accessibility và Keyboard Navigation
- Các kỹ thuật tối ưu hiệu năng khi làm việc với DOM

Đây là nền tảng quan trọng trước khi học Async JavaScript, API, Frameworks và Frontend Development chuyên sâu.
