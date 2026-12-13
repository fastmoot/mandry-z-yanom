/* =========================================================
   ЛР6, завдання 3. Інтерактивна галерея-слайдер
   - масив зображень + індекс поточного (currentIndex);
   - функція showImage(index) змінює src/alt без перезавантаження;
   - кнопки «Попереднє»/«Наступне», крапки, клавіші ← →, свайп;
   - перехід по колу: після останнього фото — перше, і навпаки.
   ========================================================= */

// Масив зображень: шлях до файлу, alt (для доступності) і підпис.
// small (необов'язково) — легша версія 800px для телефонів (завдання 4)
const images = [
  { src: "img/gallery/carpathians.webp", small: "img/gallery/carpathians-800.webp", alt: "Світанок у Карпатах: туман у долинах", caption: "Карпати. Туман, що стелиться долинами" },
  { src: "img/gallery/odesa.webp", small: "img/gallery/odesa-800.webp",       alt: "Одеський оперний театр і вулиця з кав'ярнями", caption: "Одеса. Опера й неквапні вулиці" },
  { src: "img/gallery/lviv.webp", small: "img/gallery/lviv-800.webp",        alt: "Площа Ринок у Львові з кам'яницями", caption: "Львів. Площа Ринок зранку" },
  { src: "img/gallery/kamianets.webp", small: "img/gallery/kamianets-800.webp", alt: "Кам'янець-Подільська фортеця на світанку", caption: "Кам'янець-Подільський. Фортеця над каньйоном" },
  { src: "img/gallery/svitiaz.webp", small: "img/gallery/svitiaz-800.webp", alt: "Прозора вода озера Світязь і зарості очерету", caption: "Світязь. Вода, прозора до дна" },
  { src: "img/gallery/chernivtsi.webp", small: "img/gallery/chernivtsi-800.webp", alt: "Резиденція митрополитів у Чернівцях", caption: "Чернівці. Резиденція, схожа на казку" },
  { src: "img/gallery/synevyr.webp", small: "img/gallery/synevyr-800.webp", alt: "Озеро Синевир серед смерекового лісу", caption: "Синевир. «Морське око» Карпат" }
];

let currentIndex = 0;      // індекс фото, яке показано зараз
const FADE_MS = 200;       // тривалість згасання (як transition у CSS)

// Елементи DOM
const slider  = document.getElementById("slider");
const img     = document.getElementById("slider-img");
const caption = document.getElementById("slider-caption");
const counter = document.getElementById("slider-counter");
const prevBtn = document.getElementById("slider-prev");
const nextBtn = document.getElementById("slider-next");
const dotsBox = document.getElementById("slider-dots");

// Крапки-індикатори: по одній кнопці на кожне фото масиву
const dots = images.map((item, i) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "slider__dot";
  dot.setAttribute("aria-label", `Фото ${i + 1}: ${item.caption}`);
  dot.addEventListener("click", () => showImage(i));
  dotsBox.append(dot);
  return dot;
});

/* ---------- Головна функція: показати фото з індексом index ---------- */
function showImage(index) {
  // Зациклення: -1 → останнє фото, images.length → перше
  currentIndex = (index + images.length) % images.length;
  const item = images[currentIndex];

  // Плавна зміна: гасимо фото, міняємо src, після завантаження показуємо знову
  // (якщо це те саме фото — нічого не міняємо)
  if (img.getAttribute("src") !== item.src) {
    img.classList.add("is-fading");
    setTimeout(() => {
      // Якщо є легка версія — браузер сам обере потрібну за шириною екрана
      if (item.small) {
        img.srcset = `${item.small} 800w, ${item.src} 1200w`;
        img.sizes = "(min-width: 1024px) 960px, 100vw";
      } else {
        img.removeAttribute("srcset");
      }
      img.src = item.src;
      img.alt = item.alt;
      caption.textContent = item.caption;
    }, FADE_MS);
  }

  counter.textContent = `${currentIndex + 1} / ${images.length}`;
  dots.forEach((dot, i) => dot.setAttribute("aria-current", String(i === currentIndex)));

  // Наперед завантажуємо наступне фото, щоб перемикання було миттєвим
  const next = images[(currentIndex + 1) % images.length];
  const preload = new Image();
  if (next.small) {
    preload.sizes = "(min-width: 1024px) 960px, 100vw";
    preload.srcset = `${next.small} 800w, ${next.src} 1200w`;
  }
  preload.src = next.src;
}

// Коли нове фото завантажилось (або не змогло) — прибираємо згасання
img.addEventListener("load", () => img.classList.remove("is-fading"));
img.addEventListener("error", () => img.classList.remove("is-fading"));

/* ---------- Обробники подій ---------- */
prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
nextBtn.addEventListener("click", () => showImage(currentIndex + 1));

// Клавіатура: стрілки працюють, коли фокус на слайдері
slider.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showImage(currentIndex - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showImage(currentIndex + 1);
  }
});

// Свайп на сенсорних екранах (Pointer Events працюють і для миші, і для пальця)
let startX = null;
const frame = slider.querySelector(".slider__frame");

frame.addEventListener("pointerdown", (event) => {
  startX = event.clientX;
});

frame.addEventListener("pointerup", (event) => {
  if (startX === null) return;
  const dx = event.clientX - startX;
  if (Math.abs(dx) > 50) {               // поріг 50px, щоб не реагувати на випадковий дотик
    showImage(dx < 0 ? currentIndex + 1 : currentIndex - 1);
  }
  startX = null;
});

frame.addEventListener("pointercancel", () => { startX = null; });

// Початковий стан: перше фото, лічильник і активна крапка
showImage(0);
