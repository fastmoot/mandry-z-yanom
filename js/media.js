/* =========================================================
   ЛР7, завдання 8. Запуск CSS-анімацій (@keyframes описані в style.css)
   JS лише додає/знімає класи — сама анімація повністю на CSS.
   ========================================================= */

/* ---------- 1. Поява блоків при прокрутці (анімація fade-up) ---------- */
// Елементи, які «випливають» знизу, коли доходять до екрана
const revealItems = document.querySelectorAll(
  ".media .section-head, .media-photo, .media-card, .media-video, .photo-grid__title, .photo-grid__item, .photo-grid__more"
);

if ("IntersectionObserver" in window) {
  // Ховаємо елементи лише коли JS працює (без JS усе видно одразу)
  revealItems.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible"); // запускає @keyframes fade-up
        observer.unobserve(entry.target);         // анімація лише один раз
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((el) => observer.observe(el));
}

/* ---------- 2. «Еквалайзер» рухається, поки грає аудіо ---------- */
const audioCard = document.querySelector(".media-card--audio");
const audio = audioCard.querySelector("audio");

audio.addEventListener("play", () => audioCard.classList.add("is-playing"));
audio.addEventListener("pause", () => audioCard.classList.remove("is-playing"));
audio.addEventListener("ended", () => audioCard.classList.remove("is-playing"));
