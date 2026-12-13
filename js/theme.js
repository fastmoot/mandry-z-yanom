/* =========================================================
   ЛР6, завдання 2. Перемикання світлої / темної теми
   Тема змінюється додаванням CSS-класу до <html>:
   .theme-light або .theme-dark. Самі кольори описані в style.css
   (змінні CSS), тож JS не змінює стилі напряму — лише клас.
   ========================================================= */

const THEME_KEY = "mandry-theme";                          // ключ у localStorage
const root = document.documentElement;                     // елемент <html>
const themeButtons = document.querySelectorAll(".theme-switch__btn");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)"); // тема ОС

// Прочитати збережений вибір (light | dark | system)
function getSavedMode() {
  try {
    return localStorage.getItem(THEME_KEY) || "system";
  } catch (e) {
    return "system"; // localStorage може бути недоступний (приватний режим)
  }
}

// Застосувати тему: mode — "light", "dark" або "system"
function applyTheme(mode) {
  const isDark = mode === "dark" || (mode === "system" && systemDark.matches);

  // Перемикаємо CSS-класи на <html>
  root.classList.toggle("theme-dark", isDark);
  root.classList.toggle("theme-light", !isDark);

  // Позначаємо активну кнопку (aria-pressed — для стилів і скрінрідерів)
  themeButtons.forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.theme === mode));
  });
}

// Обробник кліку для кожної кнопки теми
themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.theme;
    applyTheme(mode);
    try {
      localStorage.setItem(THEME_KEY, mode); // запам'ятовуємо вибір
    } catch (e) { /* без збереження — тема все одно зміниться */ }
  });
});

// Режим «Як у системі»: реагуємо, якщо користувач змінив тему ОС
systemDark.addEventListener("change", () => {
  if (getSavedMode() === "system") applyTheme("system");
});

// Початковий стан кнопок
applyTheme(getSavedMode());
