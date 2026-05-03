const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const editToggle = document.querySelector("#editToggle");
const resetContent = document.querySelector("#resetContent");
const editableElements = document.querySelectorAll(".editable");

const STORAGE_PREFIX = "localsite:";
let editMode = false;

function loadTheme() {
  const savedTheme = localStorage.getItem(`${STORAGE_PREFIX}theme`);
  if (savedTheme === "dark") {
    root.classList.add("dark");
    themeToggle.textContent = "☀️";
  }
}

function toggleTheme() {
  root.classList.toggle("dark");
  const isDark = root.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem(`${STORAGE_PREFIX}theme`, isDark ? "dark" : "light");
}

function loadEditableContent() {
  editableElements.forEach((element) => {
    const key = element.dataset.key;
    const savedValue = localStorage.getItem(`${STORAGE_PREFIX}${key}`);

    if (savedValue !== null) {
      element.innerHTML = savedValue;
    }
  });
}

function setEditMode(enabled) {
  editMode = enabled;
  document.body.classList.toggle("editing", editMode);
  editToggle.textContent = editMode ? "✅ Готово" : "✏️ Редактировать";

  editableElements.forEach((element) => {
    element.contentEditable = editMode ? "true" : "false";
  });
}

function saveElement(element) {
  const key = element.dataset.key;
  if (!key) return;
  localStorage.setItem(`${STORAGE_PREFIX}${key}`, element.innerHTML);
}

function resetSavedContent() {
  const confirmed = confirm("Сбросить весь текст, который был изменен через браузер?");
  if (!confirmed) return;

  Object.keys(localStorage)
    .filter((key) => key.startsWith(STORAGE_PREFIX) && key !== `${STORAGE_PREFIX}theme`)
    .forEach((key) => localStorage.removeItem(key));

  window.location.reload();
}

themeToggle.addEventListener("click", toggleTheme);

editToggle.addEventListener("click", () => {
  setEditMode(!editMode);
});

resetContent.addEventListener("click", resetSavedContent);

editableElements.forEach((element) => {
  element.addEventListener("input", () => saveElement(element));

  element.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey && element.tagName !== "P") {
      event.preventDefault();
      element.blur();
    }
  });
});

loadTheme();
loadEditableContent();
