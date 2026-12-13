/* =========================================================
   ЛР6, завдання 4. Коректна робота меню на різних ширинах екрана
   Бургер-меню з ЛР5 працює на CSS (checkbox), тут — зручності:
   - меню закривається після вибору пункту (інакше на телефоні
     воно лишається відкритим поверх сторінки);
   - закривається клавішею Esc;
   - закривається при переході на десктопну ширину (≥1024px),
     щоб після повернення до вузького вікна не «вискакувало» відкритим.
   ========================================================= */

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.querySelectorAll(".main-nav a");
const desktop = window.matchMedia("(min-width: 1024px)"); // той самий брейкпоінт, що в CSS

function closeMenu() {
  navToggle.checked = false;
}

// Клік по пункту меню → закрити панель
navLinks.forEach((link) => link.addEventListener("click", closeMenu));

// Esc → закрити панель
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navToggle.checked) closeMenu();
});

// Зміна ширини вікна через брейкпоінт → закрити панель
desktop.addEventListener("change", closeMenu);
