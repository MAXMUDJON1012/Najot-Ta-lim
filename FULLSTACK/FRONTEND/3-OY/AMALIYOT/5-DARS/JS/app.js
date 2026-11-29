import initialUsers from "../DATA/users.js";

let users = [...initialUsers];
let editingUserId = null;

const tbody = document.getElementById("usersTableBody");
const addUserBtn = document.getElementById("addUserBtn");
const userModal = document.getElementById("userModal");
const modalTitle = document.getElementById("modalTitle");
const userForm = document.getElementById("userForm");
const cancelBtn = document.getElementById("cancelBtn");

// Jadvalni ekranga chizish (Render)
function renderUsers() {
  tbody.innerHTML = "";

  users.forEach((user) => {
    const roleClass = user.role.toLowerCase(); // admin, user yoki manager
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${user.id}</td>
      <td>
        <img src="${user.image}" alt="${user.firstName}" class="user-img" />
      </td>
      <td>${user.firstName}</td>
      <td>${user.lastName}</td>
      <td>${user.email}</td>
      <td>${user.age}</td>
      <td>
        <span class="role ${roleClass}">${user.role}</span>
      </td>
      <td>
        <div class="action-btns">
          <button onclick="openEditModal(${user.id})" class="update-btn">Update</button>
          <button onclick="deleteUser(${user.id})" class="delete-btn">Delete</button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

// O'chirish (Delete)
window.deleteUser = function (id) {
  users = users.filter((user) => user.id !== id);
  renderUsers();
};

// Tahrirlash oynasini ochish (Update)
window.openEditModal = function (id) {
  const user = users.find((u) => u.id === id);
  if (!user) return;

  editingUserId = id;
  modalTitle.textContent = "Update User";

  document.getElementById("firstName").value = user.firstName;
  document.getElementById("lastName").value = user.lastName;
  document.getElementById("email").value = user.email;
  document.getElementById("age").value = user.age;
  document.getElementById("role").value = user.role;
  document.getElementById("image").value = user.image;

  userModal.classList.remove("hidden");
};

// Yangi user qo'shish oynasini ochish (Add)
addUserBtn.addEventListener("click", () => {
  editingUserId = null;
  modalTitle.textContent = "Add User";
  userForm.reset();
  userModal.classList.remove("hidden");
});

// Modalni yopish
cancelBtn.addEventListener("click", () => {
  userModal.classList.add("hidden");
});

// Formani saqlash (Add yoki Update)
userForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const age = Number(document.getElementById("age").value);
  const role = document.getElementById("role").value;
  const imageInput = document.getElementById("image").value.trim();
  const image = imageInput || "https://randomuser.me/api/portraits/lego/1.jpg";

  if (editingUserId !== null) {
    // Mavjud userni yangilash
    users = users.map((user) =>
      user.id === editingUserId
        ? { ...user, firstName, lastName, email, age, role, image }
        : user,
    );
  } else {
    // Yangi user qo'shish
    const newId =
      users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    users.push({
      id: newId,
      firstName,
      lastName,
      email,
      age,
      role,
      image,
    });
  }

  userModal.classList.add("hidden");
  renderUsers();
});

// Dastlabki ro'yxatni chiqarish
renderUsers();
