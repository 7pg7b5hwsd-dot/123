const documents = [
  {
    number: "2026/KZ-ALM/SLZ/000128",
    type: "Служебная записка",
    author: "А. Садыков",
    status: "approval",
    label: "Согласование",
    due: "12.07.2026"
  },
  {
    number: "2026/KZ-AST/PRK/000041",
    type: "Приказ",
    author: "Д. Ахметова",
    status: "signed",
    label: "Подписано",
    due: "09.07.2026"
  },
  {
    number: "2026/KZ-ALM/AKT/000204",
    type: "Акт",
    author: "М. Ибраев",
    status: "overdue",
    label: "Просрочено",
    due: "07.07.2026"
  },
  {
    number: "2026/KZ-SHY/PIS/000319",
    type: "Письмо",
    author: "Е. Нурлан",
    status: "approval",
    label: "Согласование",
    due: "14.07.2026"
  },
  {
    number: "2026/KZ-ALM/PRT/000056",
    type: "Протокол",
    author: "К. Темир",
    status: "signed",
    label: "Подписано",
    due: "08.07.2026"
  }
];

const rows = document.querySelector("#documentRows");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll("[data-filter]");
const roleSelect = document.querySelector("#roleSelect");
const currentRole = document.querySelector("#currentRole");
const themeToggle = document.querySelector("#themeToggle");
const generateBtn = document.querySelector("#generateBtn");
const aiPrompt = document.querySelector("#aiPrompt");
const aiResult = document.querySelector("#aiResult");

let activeFilter = "all";

function renderDocuments() {
  const query = searchInput.value.trim().toLowerCase();
  const visible = documents.filter((item) => {
    const matchesFilter = activeFilter === "all" || item.status === activeFilter;
    const haystack = `${item.number} ${item.type} ${item.author} ${item.label}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });

  rows.innerHTML = visible.map((item) => `
    <tr>
      <td>${item.number}</td>
      <td>${item.type}</td>
      <td>${item.author}</td>
      <td><span class="status ${item.status}">${item.label}</span></td>
      <td>${item.due}</td>
    </tr>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderDocuments();
  });
});

searchInput.addEventListener("input", renderDocuments);

roleSelect.addEventListener("change", () => {
  currentRole.textContent = roleSelect.value;
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

generateBtn.addEventListener("click", () => {
  const text = aiPrompt.value.trim() || "Создать документ";
  aiResult.textContent = `AI подготовил черновик: "${text}". Заполнены реквизиты, назначен маршрут Исполнитель -> Начальник -> Директор -> ЭЦП -> Архив.`;
});

renderDocuments();
