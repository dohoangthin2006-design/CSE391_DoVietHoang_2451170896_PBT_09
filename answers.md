# PHIẾU BÀI TẬP 09 — ĐÁP ÁN PHẦN A & C

---

## PHẦN A — KIỂM TRA ĐỌC HIỂU

### Câu A1 — DOM Tree

**Sơ đồ cây DOM:**

```
document
└── html
    └── body
        └── div#app
            ├── header
            │   ├── h1  ["Todo App"]
            │   └── nav
            │       ├── a.active  ["All"]
            │       ├── a         ["Active"]
            │       └── a         ["Completed"]
            └── main
                ├── form#todoForm
                │   ├── input#todoInput  [type="text"]
                │   └── button           ["Add"]
                └── ul#todoList
                    ├── li.todo-item           ["Learn HTML"]
                    └── li.todo-item.completed ["Learn CSS"]
```

**querySelector cho mỗi yêu cầu:**

```javascript
// Chọn thẻ <h1>
document.querySelector("h1");
// hoặc cụ thể hơn:
document.querySelector("#app header h1");

// Chọn input trong form
document.querySelector("#todoForm input");
// hoặc bằng id:
document.querySelector("#todoInput");

// Chọn tất cả .todo-item (trả về NodeList)
document.querySelectorAll(".todo-item");

// Chọn link đang active
document.querySelector("nav a.active");
// hoặc:
document.querySelector(".active");

// Chọn <li> đầu tiên trong #todoList
document.querySelector("#todoList li:first-child");
// hoặc:
document.querySelector("#todoList .todo-item");

// Chọn tất cả <a> bên trong <nav>
document.querySelectorAll("nav a");
```

---

### Câu A2 — innerHTML vs textContent

**Sự khác nhau:**

|            | `innerHTML`                   | `textContent`      |
| ---------- | ----------------------------- | ------------------ |
| Nội dung   | HTML + text                   | Chỉ text thuần     |
| Parse HTML | Có (nguy hiểm nếu input user) | Không (an toàn)    |
| Tốc độ     | Chậm hơn (parse HTML)         | Nhanh hơn          |
| Dùng khi   | Muốn render HTML có tags      | Muốn hiển thị text |

**Ví dụ:**

```javascript
const el = document.querySelector("#output");

// innerHTML: render HTML tag
el.innerHTML = "<strong>In đậm</strong>"; // → hiển thị chữ in đậm
el.textContent = "<strong>In đậm</strong>"; // → hiển thị nguyên ký tự <>

// Dùng textContent khi hiển thị dữ liệu user
el.textContent = userName; // an toàn

// Dùng innerHTML khi tạo cấu trúc HTML từ data đáng tin cậy
el.innerHTML = `<span class="badge">${count}</span>`;
```

**XSS — Cross-Site Scripting:**

```javascript
// ❌ NGUY HIỂM — user có thể nhập mã độc:
// Input: <img src=x onerror="alert('Hacked!')">
const userInput = document.querySelector("#search").value;
document.querySelector("#result").innerHTML = userInput;
// → Trình duyệt parse HTML, thực thi onerror → chạy JS tùy ý

// ✅ SỬA: dùng textContent (không parse HTML)
document.querySelector("#result").textContent = userInput;
// → Hiển thị nguyên văn, không thực thi JS

// ✅ Hoặc dùng createElement:
const span = document.createElement("span");
span.textContent = userInput; // safe
document.querySelector("#result").appendChild(span);
```

**Nguyên tắc:** Không bao giờ đặt dữ liệu từ user trực tiếp vào `innerHTML`.

---

### Câu A3 — Event Bubbling

**Khi click vào button (KHÔNG có stopPropagation):**

```
BUTTON   ← event bắt đầu tại #btn
INNER    ← bubble lên #inner
OUTER    ← bubble lên #outer
```

**Giải thích:** Event Bubbling là cơ chế sự kiện "nổi bọt" từ phần tử nguồn lên các phần tử cha. Khi click `#btn`, sự kiện chạy handler tại `#btn` trước, rồi bubble lên `#inner`, rồi `#outer`.

**Nếu bỏ comment `e.stopPropagation()`:**

```
BUTTON   ← dừng lại ở đây
```

`stopPropagation()` ngăn event bubble lên các phần tử cha — `#inner` và `#outer` sẽ không nhận được event nữa.

---

## PHẦN C — DEBUG & PHÂN TÍCH

### Câu C1 — Debug (tất cả lỗi)

```javascript
// LỖI 1: countDisplay.innerHTML = count
// → Nên dùng textContent cho số nguyên (an toàn + ngữ nghĩa đúng)
// SỬA: countDisplay.textContent = count;

// LỖI 2: "onclick" không phải tên event hợp lệ
// document.querySelector("#decrementBtn").addEventListener("onclick", ...)
// SỬA: addEventListener("click", ...)

// LỖI 3: countDisplay = count
// → countDisplay là DOM element (const), không thể reassign; muốn thay nội dung phải dùng .textContent
// SỬA: countDisplay.textContent = count;

// LỖI 4: historyList.innerHTML = null
// → null bị ép thành chuỗi "null", hiện chữ "null" trong DOM
// SỬA: historyList.innerHTML = ""; hoặc historyList.replaceChildren();

// LỖI 5: item.remove (thiếu dấu ())
// → Chỉ tham chiếu hàm, không gọi nó
// SỬA: item.remove();

// LỖI 6: count = localStorage.getItem("count")
// → localStorage.getItem trả về string, nên count trở thành string
//    Phép cộng sau đó sẽ nối chuỗi thay vì cộng số
// SỬA: count = Number(localStorage.getItem("count")) || 0;

// LỖI 7 (tiềm ẩn): countDisplay.innerHTML ở increment/decrement
// → Không cần thiết dùng innerHTML cho số; dùng textContent
// SỬA: countDisplay.textContent = count;
```

**Code đã sửa hoàn chỉnh:**

```javascript
const countDisplay = document.querySelector(".count");
const historyList = document.getElementById("history");
let count = 0;

document.querySelector("#incrementBtn").addEventListener("click", function () {
  count++;
  countDisplay.textContent = count; // SỬA LỖI 1 & 7

  const li = document.createElement("li");
  li.textContent = "Count changed to " + count;
  li.addEventListener("click", function () {
    deleteHistory(this);
  });
  historyList.append(li);
});

document.querySelector("#decrementBtn").addEventListener("click", function () {
  // SỬA LỖI 2
  count--;
  countDisplay.textContent = count; // SỬA LỖI 7
});

document.querySelector("#resetBtn").addEventListener("click", () => {
  count = 0;
  countDisplay.textContent = count; // SỬA LỖI 3
  historyList.innerHTML = ""; // SỬA LỖI 4
});

function deleteHistory(element) {
  element.parentNode.removeChild(element);
}

document.querySelector("#clearHistory").addEventListener("click", () => {
  const items = historyList.querySelectorAll("li");
  items.forEach((item) => {
    item.remove(); // SỬA LỖI 5 (thêm ())
  });
});

window.addEventListener("beforeunload", () => {
  localStorage.setItem("count", count);
  localStorage.setItem("history", historyList.innerHTML);
});

window.addEventListener("load", () => {
  count = Number(localStorage.getItem("count")) || 0; // SỬA LỖI 6
  countDisplay.textContent = count;
});
```

---

### Câu C2 — Performance

**1. Tại sao bind event lên 1000 elements riêng lẻ là BAD PRACTICE?**

- **Tốn bộ nhớ:** 1000 event listener = 1000 function references trong memory
- **Chậm khi render:** Phải loop qua tất cả elements để attach listener
- **Khó quản lý dynamic content:** Elements tạo sau (append vào DOM sau) không có listener — phải manually bind thêm
- **Memory leak:** Nếu element bị xóa nhưng listener không được remove, closure giữ reference → rò bộ nhớ

**Event Delegation giải quyết:**

Thay vì bind lên từng element con, bind **1 listener duy nhất lên element cha**. Nhờ Event Bubbling, mọi click trên con đều bubble lên cha:

```javascript
// ❌ BAD — 1000 listeners
document.querySelectorAll(".item").forEach((item) => {
  item.addEventListener("click", handleClick);
});

// ✅ GOOD — Event Delegation (1 listener)
document.querySelector("#list").addEventListener("click", (e) => {
  // Kiểm tra event target có phải element mình quan tâm không
  if (e.target.classList.contains("item")) {
    handleClick(e.target);
  }
  // Dùng closest() cho các element lồng nhau:
  const item = e.target.closest(".item");
  if (item) handleClick(item);
});
```

Lợi ích: 1 listener, hoạt động với cả elements thêm vào sau, tiết kiệm memory.

---

**2. Refactor dùng DocumentFragment:**

```javascript
// ❌ BAD — 1000 lần reflow/repaint
for (let i = 0; i < 1000; i++) {
  const div = document.createElement("div");
  div.textContent = `Item ${i}`;
  document.body.appendChild(div); // Mỗi lần appendChild → browser tính toán lại layout
}

// ✅ GOOD — DocumentFragment: chỉ 1 lần reflow
const fragment = document.createDocumentFragment();

for (let i = 0; i < 1000; i++) {
  const div = document.createElement("div");
  div.textContent = `Item ${i}`;
  fragment.appendChild(div); // Thêm vào fragment trong memory, KHÔNG chạm DOM thật
}

document.body.appendChild(fragment); // 1 lần duy nhất chạm DOM thật → 1 lần reflow
```

**Tại sao DocumentFragment nhanh hơn:**

- `DocumentFragment` là node "ảo" trong memory, không gắn vào DOM thật
- Mọi thao tác trên fragment đều xảy ra trong RAM — không trigger reflow/repaint
- Chỉ khi `appendChild(fragment)` cuối cùng thì browser mới tính toán layout 1 lần duy nhất
- Kết quả: từ 1000 layout recalculations → 1 layout recalculation
