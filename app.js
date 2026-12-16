const clouds = [
  [
    "Кучевые",
    "Cumulus",
    4,
    "0,5–2 км",
    "Отдельные белые облака с плоским основанием и округлой вершиной. Похожи на горы взбитых сливок.",
    "Небольшие кучевые облака часто появляются в ясный день и исчезают к вечеру. Быстрый рост вверх может предвещать ливень.",
  ],
  [
    "Перистые",
    "Cirrus",
    1,
    "5–13 км",
    "Тонкие белые волокна, похожие на мазки кисти или птичьи перья. Состоят из кристалликов льда.",
    "Осадки из них обычно не достигают земли. Если перистых облаков становится всё больше, возможно приближение тёплого фронта.",
  ],
  [
    "Высококучевые",
    "Altocumulus",
    2,
    "2–7 км",
    "Гряды белых или сероватых хлопьев с затенёнными боками. В отличие от кучевых, часто покрывают небо ровными рядами.",
    "Если утром над общим основанием вырастают маленькие башенки, во второй половине дня возможна гроза.",
  ],
  [
    "Слоистые",
    "Stratus",
    3,
    "0–2 км",
    "Низкая серая пелена с ровным основанием. Иногда возникает, когда туман немного приподнимается над землёй.",
    "Под таким покровом часто прохладно и сыро. Возможны морось или мелкие снежные зёрна.",
  ],
  [
    "Кучево-дождевые",
    "Cumulonimbus",
    4,
    "0,5–2 км",
    "Огромные башни с тёмным основанием. Верхушка может достигать тропопаузы и растекаться в стороны, напоминая наковальню.",
    "Связаны с ливнями, грозами, шквалами и градом. Внутри соседствуют сильные восходящие и нисходящие потоки воздуха.",
  ],
  [
    "Перисто-слоистые",
    "Cirrostratus",
    1,
    "5–13 км",
    "Почти прозрачная белёсая вуаль. В её ледяных кристалликах преломляется свет, и вокруг Солнца или Луны может возникнуть кольцо — гало.",
    "Постепенное уплотнение такой пелены часто предшествует затяжным осадкам.",
  ],
  [
    "Слоисто-кучевые",
    "Stratocumulus",
    3,
    "0,5–2 км",
    "Крупные невысокие валы или глыбы с тёмными тенями. Между ними нередко видны голубые просветы.",
    "Обычно осадков мало. Иногда из облачного слоя выпадает слабый дождь или снег.",
  ],
  [
    "Высокослоистые",
    "Altostratus",
    2,
    "2–7 км",
    "Серая или синеватая сплошная пелена. Через тонкие участки диск Солнца виден словно сквозь матовое стекло.",
    "С приближением фронта слой может стать толще, опуститься и перейти в слоисто-дождевые облака.",
  ],
  [
    "Перисто-кучевые",
    "Cirrocumulus",
    1,
    "5–13 км",
    "Мелкие белые зёрна и волны без заметных теней. На вытянутой руке ширина отдельного зёрнышка высоко в небе меньше ширины мизинца.",
    "Возникают при волновых движениях воздуха на большой высоте. Осадки обычно испаряются задолго до земли.",
  ],
  [
    "Слоисто-дождевые",
    "Nimbostratus",
    2,
    "0,5–3 км",
    "Толстый сплошной слой, который полностью скрывает Солнце. Обычно формируется в среднем ярусе, но основание часто опускается в нижний.",
    "Из них часами идёт ровный дождь или снег. В отличие от грозовых облаков, они редко дают резкие порывы ветра.",
  ],
].map(([name, latin, level, height, shape, weather]) => ({
  name,
  latin,
  level,
  height,
  shape,
  weather,
  photo: `assets/${latin.toLowerCase()}.webp`,
}));

const $ = (selector) => document.querySelector(selector);
const menu = $(".menu");
document.addEventListener("click", (event) => {
  menu.setAttribute(
    "aria-expanded",
    menu.contains(event.target) &&
      menu.getAttribute("aria-expanded") === "false",
  );
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") menu.setAttribute("aria-expanded", "false");
});

const slides = [
  ["sky", clouds[0]],
  ["high", clouds[2]],
  ["storm", clouds[4]],
];
let slide = 0;
document.querySelectorAll(".slider button").forEach((button, index) => {
  button.onclick = () => {
    slide = (slide + (index ? 1 : -1) + slides.length) % slides.length;
    const [image, cloud] = slides[slide];
    $(".sky").src = `assets/${image}.webp`;
    $(".slider b").textContent = cloud.name;
    $(".slider span").textContent = cloud.latin;
  };
});

const dialog = $("dialog");
const content = $("#content");
dialog.onclick = (event) => {
  if (event.target === dialog) dialog.close();
};
function showCloud(cloud) {
  content.innerHTML = `<img src="${cloud.photo}" alt="${cloud.name}">
    <div class="panel"><small>${cloud.latin} · ${cloud.height}</small>
    <h2 id="title">${cloud.name}</h2><p>${cloud.shape}</p><p>${cloud.weather}</p></div>`;
  dialog.showModal();
}

function render(level) {
  $(".grid").replaceChildren(
    ...clouds
      .filter((c) => !level || c.level === level)
      .map((cloud) => {
        const card = document.createElement("button");
        card.className = "card";
        card.innerHTML = `<img loading="lazy" src="${cloud.photo}" alt="">
      <span class="height"><svg><use href="#layers"/></svg>${cloud.height}</span>
      <span class="caption"><b>${cloud.name}</b><small>${cloud.latin}</small><svg><use href="#arrow"/></svg></span>`;
        card.onclick = () => showCloud(cloud);
        return card;
      }),
  );
}
document.querySelectorAll(".filters button").forEach((button, level) => {
  button.onclick = () => {
    $(".filters [aria-pressed=true]").setAttribute("aria-pressed", false);
    button.setAttribute("aria-pressed", true);
    render(level);
  };
});
render(0);

const questions = [
  ["Какие облака похожи на тонкие белые перья?", [0, 1, 3], 1],
  ["От каких облаков ждать грозы и града?", [4, 9, 2], 4],
  ["В каких облаках часто появляется гало?", [3, 6, 5], 5],
  ["Из каких облаков может часами идти ровный дождь?", [8, 9, 0], 9],
  ["Какие облака напоминают приподнявшийся туман?", [3, 1, 7], 3],
];
function quiz(index, score) {
  if (index === questions.length) {
    content.innerHTML = `<div class="panel"><small>Результат теста</small><h2 id="title">${score} из ${index} верно</h2><button class="action">Пройти ещё раз</button></div>`;
    $(".action").onclick = () => quiz(0, 0);
  } else {
    const [text, options, correct] = questions[index];
    content.innerHTML = `<div class="panel"><small>Вопрос ${index + 1} из ${questions.length}</small>
      <h2 id="title">${text}</h2>${options.map((id) => `<button class="answer">${clouds[id].name}</button>`).join("")}
      <div id="feedback" aria-live="polite"></div></div>`;
    const answers = document.querySelectorAll(".answer");
    answers.forEach((button, i) => {
      button.onclick = () => {
        const right = options[i] === correct;
        answers.forEach((b) => (b.disabled = true));
        answers[options.indexOf(correct)].classList.add("correct");
        if (!right) button.classList.add("wrong");
        $("#feedback").innerHTML =
          `<p>${right ? "Верно!" : "Правильный ответ: " + clouds[correct].name.toLowerCase() + "."}</p>
          <button class="action">${index + 1 === questions.length ? "Показать результат" : "Дальше"}</button>`;
        $(".action").onclick = () => quiz(index + 1, score + Number(right));
        $(".action").focus();
      };
    });
  }
  if (!dialog.open) dialog.showModal();
  $("#title").tabIndex = -1;
  $("#title").focus();
}
$(".test").onclick = () => quiz(0, 0);
