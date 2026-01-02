class Employee {
  constructor(tk, name, email, password, ngayLam, luongCB, chucVu, gioLam) {
    this.tk = tk;
    this.name = name;
    this.email = email;
    this.password = password;
    this.ngayLam = ngayLam;
    this.luongCB = luongCB;
    this.chucVu = chucVu;
    this.gioLam = gioLam;
    this.totalSalary = this.calcTotalSalary();
    this.loaiNV = this.xepLoaiNV();
  }

  calcTotalSalary() {
    if (this.chucVu === "Giám đốc") return this.luongCB * 3;
    if (this.chucVu === "Trưởng Phòng") return this.luongCB * 2;
    if (this.chucVu === "Nhân Viên") return this.luongCB * 1.5;
    return 0;
  }

  xepLoaiNV() {
    if (this.gioLam >= 192) return "Xuất sắc";
    if (this.gioLam >= 176) return "Giỏi";
    if (this.gioLam >= 160) return "Khá";
    return "Trung bình";
  }
}

let employees = [];
let editIndex = -1;

const notify = msg => {
  const n = document.createElement("div");
  n.className = "alert alert-danger";
  n.style.position = "fixed";
  n.style.top = "20px";
  n.style.right = "20px";
  n.style.zIndex = "9999";
  n.innerText = msg;
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 3000);
};

function validateForm() {
  const tk = document.getElementById("tknv").value.trim();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const ngayLam = document.getElementById("datepicker").value.trim();
  const luongCB = document.getElementById("luongCB").value.trim();
  const chucVu = document.getElementById("chucvu").value;
  const gioLam = document.getElementById("gioLam").value.trim();

  const salary = Number(luongCB);
  const hours = Number(gioLam);

  if (!tk) return notify("❌ Tài khoản không được để trống"), false;
  if (!/^[0-9]+$/.test(tk)) return notify("❌ Tài khoản phải là ký số"), false;
  if (tk.length < 4 || tk.length > 6) return notify("❌ Tài khoản phải từ 4 đến 6 ký số"), false;

  if (!name) return notify("❌ Họ tên không được để trống"), false;
  if (!/^[A-Za-zÀ-ỹ\s]+$/.test(name)) return notify("❌ Họ tên chỉ được chứa chữ, không chứa số hoặc ký tự lạ"), false;

  if (!email) return notify("❌ Email không được để trống"), false;
  if (!/^\w+@\w+\.\w+(\.\w+)?$/.test(email)) return notify("❌ Email sai định dạng (vd: example@mail.com)"), false;

  if (!password) return notify("❌ Mật khẩu không được để trống"), false;
  if (password.length < 6 || password.length > 10) return notify("❌ Mật khẩu phải từ 6 đến 10 ký tự"), false;
  if (!/(?=.*\d)/.test(password)) return notify("❌ Mật khẩu phải chứa ít nhất 1 ký tự số"), false;
  if (!/(?=.*[A-Z])/.test(password)) return notify("❌ Mật khẩu phải chứa ít nhất 1 chữ in hoa"), false;
  if (!/(?=.*[^A-Za-z0-9])/.test(password)) return notify("❌ Mật khẩu phải chứa ít nhất 1 ký tự đặc biệt"), false;

  if (!ngayLam) return notify("❌ Ngày làm không được để trống"), false;
  if (!/^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/([0-9]{4})$/.test(ngayLam))
    return notify("❌ Ngày làm phải đúng định dạng mm/dd/yyyy (vd: 12/30/2025)"), false;

  if (!luongCB) return notify("❌ Lương cơ bản không được để trống"), false;
  if (isNaN(salary)) return notify("❌ Lương phải là số hợp lệ"), false;
  if (salary < 1000000 || salary > 20000000)
    return notify("❌ Lương cơ bản phải từ 1.000.000 đến 20.000.000 VND"), false;

  if (!["Giám đốc", "Trưởng Phòng", "Nhân Viên"].includes(chucVu))
    return notify("❌ Chức vụ phải là Giám đốc, Trưởng Phòng hoặc Nhân Viên"), false;

  if (!gioLam) return notify("❌ Giờ làm không được để trống"), false;
  if (isNaN(hours)) return notify("❌ Giờ làm phải là số"), false;
  if (hours < 80 || hours > 200) return notify("❌ Giờ làm trong tháng phải từ 80 đến 200 giờ"), false;

  return true;
}

function renderTable(list = employees) {
  const tbody = document.getElementById("tableDanhSach");
  tbody.innerHTML = "";

  list.forEach((emp, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${emp.tk}</td>
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>${emp.ngayLam}</td>
        <td>${emp.chucVu}</td>
        <td>${emp.totalSalary.toLocaleString()} VND</td>
        <td>${emp.loaiNV}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="deleteEmployee(${index})">Xóa</button>
          <button class="btn btn-warning btn-sm" data-toggle="modal" data-target="#myModal" onclick="loadEdit(${index})">Sửa</button>
        </td>
      </tr>
    `;
  });
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  renderTable();
}

function loadEdit(index) {
  editIndex = index;
  const emp = employees[index];

  document.getElementById("tknv").value = emp.tk;
  document.getElementById("name").value = emp.name;
  document.getElementById("email").value = emp.email;
  document.getElementById("password").value = emp.password;
  document.getElementById("datepicker").value = emp.ngayLam;
  document.getElementById("luongCB").value = emp.luongCB;
  document.getElementById("chucvu").value = emp.chucVu;
  document.getElementById("gioLam").value = emp.gioLam;

  document.getElementById("btnThemNV").style.display = "none";
  document.getElementById("btnCapNhat").style.display = "inline-block";
}

function updateEmployee() {
  if (!validateForm()) return;

  const tk = document.getElementById("tknv").value.trim();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const ngayLam = document.getElementById("datepicker").value.trim();
  const luongCB = Number(document.getElementById("luongCB").value.trim());
  const chucVu = document.getElementById("chucvu").value;
  const gioLam = Number(document.getElementById("gioLam").value.trim());

  employees[editIndex] = new Employee(tk, name, email, password, ngayLam, luongCB, chucVu, gioLam);
  renderTable();
  document.getElementById("btnDong").click();
}

document.getElementById("btnThemNV").addEventListener("click", () => {
  if (!validateForm()) return;

  const tk = document.getElementById("tknv").value.trim();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const ngayLam = document.getElementById("datepicker").value.trim();
  const luongCB = Number(document.getElementById("luongCB").value.trim());
  const chucVu = document.getElementById("chucvu").value;
  const gioLam = Number(document.getElementById("gioLam").value.trim());

  employees.push(new Employee(tk, name, email, password, ngayLam, luongCB, chucVu, gioLam));
  notify("✔ Nhân viên đã được thêm thành công!");
  renderTable();
});

document.getElementById("btnTimNV").addEventListener("click", () => {
  const type = document.getElementById("searchName").value.trim().toLowerCase();
  const result = employees.filter(emp => emp.loaiNV.toLowerCase().includes(type));
  renderTable(result);
});

document.getElementById("btnCapNhat").addEventListener("click", updateEmployee);

renderTable();
