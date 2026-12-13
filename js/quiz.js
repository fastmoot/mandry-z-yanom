/* =========================================================
   ЛР6, завдання 1. Анкета-тест «Наскільки добре ти знаєш Україну?»
   - запитання виводяться по одному, без перезавантаження сторінки;
   - відповіді зберігаються в масиві answers;
   - після останнього запитання рахуємо бали й показуємо результат.
   ========================================================= */

// Дані тесту: текст запитання, варіанти, індекс правильного варіанта, коротка довідка
const questions = [
  {
    text: "Яка гора найвища в Україні?",
    options: ["Петрос", "Говерла", "Піп Іван", "Ай-Петрі"],
    correct: 1,
    fact: "Говерла — 2061 м. Саме на неї веде стежка з допису про Карпати."
  },
  {
    text: "Біля якого моря стоїть Одеса?",
    options: ["Азовського", "Балтійського", "Чорного", "Середземного"],
    correct: 2,
    fact: "Одеса — найбільше місто на узбережжі Чорного моря."
  },
  {
    text: "Як називається головна площа Львова з Ратушею?",
    options: ["Контрактова площа", "Площа Ринок", "Соборна площа", "Майдан Незалежності"],
    correct: 1,
    fact: "Площа Ринок разом зі Старим містом Львова — у списку ЮНЕСКО."
  },
  {
    text: "Яку карпатську страву готують з кукурудзяної крупи на сметані?",
    options: ["Деруни", "Банош", "Вареники", "Голубці"],
    correct: 1,
    fact: "Банош варять на сметані й подають з бринзою та шкварками."
  },
  {
    text: "Чим за походженням є Подільські Товтри?",
    options: ["Вулканічними горами", "Льодовиковими моренами", "Залишками давнього рифу", "Піщаними дюнами"],
    correct: 2,
    fact: "Товтри — вапнякове пасмо, колишній риф давнього Сарматського моря."
  },
  {
    text: "У якому місті стоїть Резиденція митрополитів Буковини й Далмації?",
    options: ["Ужгород", "Луцьк", "Кам'янець-Подільський", "Чернівці"],
    correct: 3,
    fact: "Резиденція в Чернівцях — пам'ятка ЮНЕСКО, нині там університет."
  },
  {
    text: "Яке з Шацьких озер найглибше?",
    options: ["Світязь", "Пісочне", "Луки", "Пулемецьке"],
    correct: 0,
    fact: "Світязь — найглибше природне озеро України (близько 58 м)."
  },
  {
    text: "Яке озеро називають «Морським оком» Карпат?",
    options: ["Несамовите", "Синевир", "Бребенескул", "Світязь"],
    correct: 1,
    fact: "Синевир на Закарпатті — найбільше гірське озеро Українських Карпат."
  },
  {
    text: "У якому місті стоїть замок Паланок?",
    options: ["Ужгород", "Хуст", "Мукачево", "Берегове"],
    correct: 2,
    fact: "Паланок височіє на горі над Мукачевом — у «Куди далі» він теж є."
  },
  {
    text: "Скільки областей в Україні?",
    options: ["12", "24", "25", "27"],
    correct: 1,
    fact: "Областей 24. А «12 областей» з Hero — це поки що мій особистий рахунок."
  }
];

// Стан тесту
let current = 0;                                     // індекс поточного запитання
let answers = new Array(questions.length).fill(null); // обрані варіанти (null — ще не відповів)

const app = document.getElementById("quiz-app");

/* ---------- Допоміжна функція: створити елемент з класом і текстом ---------- */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* ---------- Початковий екран ---------- */
function renderStart() {
  app.replaceChildren(); // очищаємо картку

  const title = el("h3", "quiz__question", "10 запитань, 4 варіанти в кожному");
  const text = el("p", "quiz__text",
    "Карпати, море, старі міста й озера. Обирай одну відповідь, у кінці побачиш свій результат і правильні відповіді.");
  const start = el("button", "btn", "Почати тест");
  start.type = "button";
  start.addEventListener("click", () => {
    current = 0;
    answers.fill(null);
    renderQuestion();
  });

  app.append(title, text, start);
}

/* ---------- Екран одного запитання ---------- */
function renderQuestion() {
  const q = questions[current];
  app.replaceChildren();

  // Прогрес: «Запитання 3 з 10» + смужка <progress>
  const progressText = el("p", "quiz__step", `Запитання ${current + 1} з ${questions.length}`);
  const progress = el("progress", "quiz__progress");
  progress.max = questions.length;
  progress.value = current + 1;
  progress.setAttribute("aria-label", "Прогрес тесту");

  // Запитання оформлене як група радіокнопок (fieldset + legend)
  const form = el("form", "quiz__form");
  const fieldset = el("fieldset", "quiz__fieldset");
  const legend = el("legend", "quiz__question", q.text);
  const list = el("div", "quiz__options");

  q.options.forEach((optionText, i) => {
    const label = el("label", "quiz__option");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";          // однакове name → можна обрати лише один варіант
    radio.value = i;
    radio.checked = answers[current] === i; // відновлюємо вибір при поверненні «Назад»

    // Подія change: запам'ятовуємо відповідь і вмикаємо кнопку «Далі»
    radio.addEventListener("change", () => {
      answers[current] = Number(radio.value);
      nextBtn.disabled = false;
    });

    label.append(radio, el("span", "quiz__option-text", optionText));
    list.append(label);
  });

  fieldset.append(legend, list);

  // Кнопки навігації
  const nav = el("div", "quiz__nav");
  const backBtn = el("button", "btn btn--ghost", "Назад");
  backBtn.type = "button";
  backBtn.disabled = current === 0;
  backBtn.addEventListener("click", () => {
    current--;
    renderQuestion();
  });

  const isLast = current === questions.length - 1;
  const nextBtn = el("button", "btn", isLast ? "Завершити" : "Далі");
  nextBtn.type = "submit";
  nextBtn.disabled = answers[current] === null; // без відповіді далі не пускаємо

  nav.append(backBtn, nextBtn);
  form.append(fieldset, nav);

  // Подія submit: Enter або «Далі» → наступне запитання чи результат
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // форма не перезавантажує сторінку
    if (answers[current] === null) return;
    if (isLast) {
      renderResult();
    } else {
      current++;
      renderQuestion();
    }
  });

  app.append(progressText, progress, form);

  // Фокус на першому варіанті — зручно проходити тест з клавіатури
  const firstRadio = form.querySelector("input[type=radio]:checked") || form.querySelector("input[type=radio]");
  firstRadio.focus({ preventScroll: true });
}

/* ---------- Підрахунок балів ---------- */
function countScore() {
  return answers.reduce((sum, answer, i) => sum + (answer === questions[i].correct ? 1 : 0), 0);
}

/* ---------- Висновок залежно від кількості балів ---------- */
function getVerdict(score) {
  if (score === questions.length) return "Ідеально! Можеш сам вести цей блог 🏆";
  if (score >= 8) return "Справжній мандрівник: рюкзак зібраний, маршрут у голові.";
  if (score >= 5) return "Непогано! Ще кілька поїздок — і буде максимум.";
  return "Час у дорогу: Україна чекає, а дописи в блозі допоможуть.";
}

/* ---------- Екран результату ---------- */
function renderResult() {
  const score = countScore();
  const percent = Math.round((score / questions.length) * 100);
  app.replaceChildren();

  const head = el("div", "quiz__result-head");
  const scoreBox = el("p", "quiz__score");
  scoreBox.append(el("span", "quiz__score-num", `${score} / ${questions.length}`), el("span", "", `${percent}%`));
  const verdict = el("h3", "quiz__question", getVerdict(score));
  head.append(scoreBox, verdict);

  // Розбір: кожне запитання, відповідь користувача й правильна відповідь
  const review = el("ol", "quiz__review");
  questions.forEach((q, i) => {
    const ok = answers[i] === q.correct;
    const item = el("li", ok ? "quiz__review-item is-correct" : "quiz__review-item is-wrong");
    item.append(el("p", "quiz__review-q", `${i + 1}. ${q.text}`));
    item.append(el("p", "quiz__review-a",
      ok ? `✓ ${q.options[q.correct]}`
         : `✗ Твоя відповідь: ${q.options[answers[i]]}. Правильно: ${q.options[q.correct]}`));
    item.append(el("p", "quiz__review-fact", q.fact));
    review.append(item);
  });

  const again = el("button", "btn", "Пройти ще раз");
  again.type = "button";
  again.addEventListener("click", () => {
    current = 0;
    answers.fill(null);
    renderQuestion();
  });

  app.append(head, review, again);
  head.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// Старт: показуємо вітальний екран тесту
renderStart();
