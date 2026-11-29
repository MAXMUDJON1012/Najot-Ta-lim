const customersData = [
  {
    id: 1,
    name: "Jane Cooper",
    company: "Microsoft",
    phone: "(225) 555-0118",
    email: "jane@microsoft.com",
    country: "United States",
    status: "Active",
  },
  {
    id: 2,
    name: "Floyd Miles",
    company: "Yahoo",
    phone: "(205) 555-0100",
    email: "floyd@yahoo.com",
    country: "Kiribati",
    status: "Inactive",
  },
  {
    id: 3,
    name: "Ronald Richards",
    company: "Adobe",
    phone: "(302) 555-0107",
    email: "ronald@adobe.com",
    country: "Israel",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Marvin McKinney",
    company: "Tesla",
    phone: "(252) 555-0126",
    email: "marvin@tesla.com",
    country: "Iran",
    status: "Active",
  },
  {
    id: 5,
    name: "Jerome Bell",
    company: "Google",
    phone: "(629) 555-0129",
    email: "jerome@google.com",
    country: "Réunion",
    status: "Active",
  },
  {
    id: 6,
    name: "Kathryn Murphy",
    company: "Microsoft",
    phone: "(406) 555-0120",
    email: "kathryn@microsoft.com",
    country: "Curaçao",
    status: "Active",
  },
  {
    id: 7,
    name: "Jacob Jones",
    company: "Yahoo",
    phone: "(208) 555-0112",
    email: "jacob@yahoo.com",
    country: "Brazil",
    status: "Active",
  },
  {
    id: 8,
    name: "Kristin Watson",
    company: "Facebook",
    phone: "(704) 555-0127",
    email: "kristin@facebook.com",
    country: "Åland Islands",
    status: "Inactive",
  },
];

const tableBody = document.getElementById("customersTableBody");
const tableSearchInput = document.getElementById("tableSearchInput");
const globalSearchInput = document.getElementById("globalSearchInput");
const sortSelect = document.getElementById("sortSelect");
const entriesInfo = document.getElementById("entriesInfo");
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const pageButtons = document.querySelectorAll(".page-btn[data-page]");
const activeNowCountEl = document.getElementById("activeNowCount");

let currentSearch = "";
let currentSort = "newest";
let activeNowCount = 189;

// Active / Inactive tugmasi bosilganda holatni va Active Now sonini o'zgartirish
function toggleStatus(id) {
  const customer = customersData.find((c) => c.id === id);
  if (!customer) return;

  if (customer.status === "Active") {
    customer.status = "Inactive";
    activeNowCount--;
  } else {
    customer.status = "Active";
    activeNowCount++;
  }

  if (activeNowCountEl) {
    activeNowCountEl.textContent = activeNowCount.toLocaleString();
  }

  renderCustomers();
}

function renderCustomers() {
  let filtered = customersData.filter((item) => {
    const query = currentSearch.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.company.toLowerCase().includes(query) ||
      item.email.toLowerCase().includes(query) ||
      item.country.toLowerCase().includes(query) ||
      item.phone.toLowerCase().includes(query)
    );
  });

  if (currentSort === "oldest") {
    filtered = [...filtered].reverse();
  } else if (currentSort === "name") {
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentSort === "active") {
    filtered = [...filtered].sort((a, b) => a.status.localeCompare(b.status));
  }

  tableBody.innerHTML = "";

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; color: #b5b7c0; padding: 32px;">
          No matching customers found
        </td>
      </tr>
    `;
    entriesInfo.textContent = "Showing 0 entries";
    return;
  }

  filtered.forEach((customer) => {
    const statusClass = customer.status === "Active" ? "active" : "inactive";
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${customer.name}</td>
      <td>${customer.company}</td>
      <td>${customer.phone}</td>
      <td>${customer.email}</td>
      <td>${customer.country}</td>
      <td>
        <span class="status-badge ${statusClass}" onclick="toggleStatus(${customer.id})">
          ${customer.status}
        </span>
      </td>
    `;

    tableBody.appendChild(tr);
  });

  entriesInfo.textContent = `Showing data 1 to ${filtered.length} of 256K entries`;
}

function handleSearch(value) {
  currentSearch = value.trim();
  tableSearchInput.value = value;
  globalSearchInput.value = value;
  renderCustomers();
}

tableSearchInput.addEventListener("input", (e) => handleSearch(e.target.value));
globalSearchInput.addEventListener("input", (e) =>
  handleSearch(e.target.value),
);

sortSelect.addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderCustomers();
});

sidebarToggle.addEventListener("click", () => {
  sidebar.classList.toggle("minimized");
});

pageButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    pageButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

renderCustomers();
