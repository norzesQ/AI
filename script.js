const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".nav");
const menuButtonLabel = menuButton.querySelector(".sr-only");

const workModeButtons = [...document.querySelectorAll("[data-work-mode]")];
const workModePanels = [...document.querySelectorAll("[data-work-panel]")];

workModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedMode = button.dataset.workMode;
    workModeButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    workModePanels.forEach((panel) => {
      panel.hidden = panel.dataset.workPanel !== selectedMode;
    });
  });
});

function setNavigationOpen(isOpen) {
  navigation.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButtonLabel.textContent = isOpen ? "Закрыть меню" : "Открыть меню";
}

menuButton.addEventListener("click", () => {
  setNavigationOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    setNavigationOpen(false);

    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setNavigationOpen(false);
    menuButton.focus();
  }
});

// Arrange the page so the main course comes before the optional project.
// Nodes are moved instead of recreated to keep their IDs, listeners and
// local-storage-backed progress controls intact.
(function arrangeCoursePage() {
  const pageContent = document.querySelector(".page-content");
  const program = document.getElementById("program");
  const foundationCourse = document.getElementById("foundation-course");
  const practiceLab = document.getElementById("practice-lab");
  const prompts = document.getElementById("prompts");
  if (!pageContent || !program || !foundationCourse || !practiceLab || !prompts) return;

  const foundationIntro = foundationCourse.querySelector(":scope > .section-heading");
  foundationIntro?.remove();

  const foundationTransition = foundationCourse.querySelector(".project-review");
  if (foundationTransition && foundationTransition.previousElementSibling?.classList.contains("foundation-transition")) {
    foundationTransition.previousElementSibling.remove();
  }
  foundationTransition?.remove();

  // The project is optional and follows the main-course final check.
  const optionalProject = document.createElement("section");
  optionalProject.className = "section optional-project";
  optionalProject.id = "optional-project";
  const optionalContainer = document.createElement("div");
  optionalContainer.className = "container";
  optionalProject.append(optionalContainer);

  [
    document.getElementById("setup-guide"),
    document.querySelector(".course-progress"),
    document.querySelector(".mobile-course-nav"),
    foundationCourse.querySelector(".project-stage-intro"),
    foundationCourse.querySelector(":scope > .lessons:not(.foundation-lessons)")
  ].forEach((node) => {
    if (node) optionalContainer.append(node);
  });

  foundationCourse.querySelectorAll(":scope > .publish-checklist, :scope > .project-review").forEach((node) => {
    optionalContainer.append(node);
  });

  program.after(practiceLab);
  practiceLab.after(optionalProject);
  optionalProject.after(prompts);

  const promptLibrary = practiceLab.querySelector("#prompt-library");
  const glossary = practiceLab.querySelector("#glossary");
  promptLibrary?.remove();
  glossary?.remove();
  const promptsContainer = prompts.querySelector(".container");
  promptsContainer?.append(promptLibrary, glossary);

  // Keep exactly one first-lesson card in the beginner section.
  const beginnerCards = document.querySelectorAll("#learn .beginner-lesson-card");
  beginnerCards.forEach((card, index) => {
    if (index > 0) card.remove();
  });
})();

const lessonDetails = {
  "foundation-1": {
    type: "Урок 1 · Знакомство",
    title: "Проверить возможности ИИ одним примером",
    summary: "Проверьте полезную задачу ИИ на одном понятном примере.",
    example: "Попросите объяснить круговорот воды простыми словами, затем сравните объяснение с учебником.",
    steps: ["Назовите одну задачу, которую ИИ может упростить.", "Получите учебный ответ или используйте подготовленный пример.", "Сопоставьте ключевые утверждения с учебником.", "Запишите способ проверки."],
    result: "Названы задача ИИ и проверяемый источник.",
    ifNot: "Уточните тему и используйте небольшой пример.",
    files: [],
    checklist: ["Задача названа", "Ответ проверен", "Источник указан"]
  },
  "foundation-2": {
    type: "Урок 2 · Чёткая просьба",
    title: "Составить запрос с целью и форматом ответа",
    summary: "Сформулируйте запрос, из которого ясны тема, читатель и формат.",
    example: "Объясни фотосинтез ученику 5 класса в трёх пунктах простыми словами.",
    steps: ["Назовите тему.", "Укажите, для кого ответ.", "Задайте объём и формат.", "Проверьте, что все условия видны в запросе."],
    result: "Запрос содержит тему, аудиторию и формат.",
    ifNot: "Разделите просьбу на цель, контекст и ограничения.",
    files: [],
    checklist: ["Есть тема", "Есть читатель", "Есть формат"]
  },
  "foundation-3": {
    type: "Урок 3 · Улучшаем запрос",
    title: "Уточнить расплывчатый запрос до плана",
    summary: "Добавьте к общей просьбе только нужные ограничения.",
    example: "Подготовь меня к контрольной по биологии о фотосинтезе за 20 минут: план из трёх пунктов и вопрос для самопроверки.",
    steps: ["Начните с фразы «Помоги подготовиться».", "Добавьте тему.", "Добавьте срок.", "Задайте формат плана."],
    result: "Получен конкретный запрос с темой, сроком и форматом.",
    ifNot: "Удалите лишние детали и оставьте то, что меняет ответ.",
    files: [],
    checklist: ["Указана тема", "Указан срок", "Указан формат"]
  },
  "foundation-4": {
    type: "Урок 4 · Проверяем",
    title: "Проверить ответ ИИ по надёжному источнику",
    summary: "Проверьте спорное утверждение независимо от ИИ.",
    example: "В утверждении «Столица Австралии — Сидней» проверьте атлас или официальный справочник.",
    steps: ["Выделите проверяемое утверждение.", "Выберите надёжный источник.", "Сверьте факт.", "Запишите вывод."],
    result: "Ошибка найдена или факт подтверждён источником.",
    ifNot: "Проверьте источники по одному и не используйте ссылку, не открывая её.",
    files: [],
    checklist: ["Утверждение выделено", "Источник открыт", "Вывод записан"]
  },
  "foundation-5": {
    type: "Урок 5 · Применение",
    title: "Составить безопасный план из заданных условий",
    summary: "Получите план и проверьте все заданные ограничения.",
    example: "Составь план уборки комнаты на 30 минут: четыре коротких шага и пять минут на перерыв.",
    steps: ["Выберите полезную задачу.", "Укажите цель и ограничения.", "Уберите личные данные.", "Сопоставьте ответ с условиями."],
    result: "План соответствует времени, числу шагов и отсутствию лишних данных.",
    ifNot: "Уточните пропущенное ограничение и запросите план заново.",
    files: [],
    checklist: ["Задача полезна", "Условия учтены", "Личные данные удалены"]
  },
  "foundation-6": {
    type: "Урок 6 · Безопасность",
    title: "Удалить личные данные из запроса",
    summary: "Проверьте запрос на секреты и личные сведения.",
    example: "Перед редактированием текста замените имя, адрес и телефон вымышленными данными.",
    steps: ["Найдите пароли и секреты.", "Найдите личные и чужие данные.", "Замените или удалите чувствительные сведения.", "Перепроверьте важные советы по надёжному источнику."],
    result: "Запрос не содержит паролей и лишних личных данных.",
    ifNot: "Не отправляйте сомнительные сведения и удалите весь не нужный контекст.",
    files: [],
    checklist: ["Нет паролей", "Нет лишних личных данных", "Важные советы перепроверены"]
  },
  "lesson-1": {
    type: "Урок 1 · Основа",
    title: "Добавить заголовок и описание на пустую страницу",
    summary: "Мы подготовили папку, пустой index.html и styles.css. Страница открывается, но в main пока нет видимого текста. Сейчас меняем только index.html: добавим заголовок и одно описание.",
    example: "Запрос для внешнего ИИ-сервиса (не ответ ИИ внутри сайта): Я начинаю проект «Мои книги». В index.html уже есть пустой каркас и main. Добавь внутрь main заголовок «Мои книги» и абзац «Список книг, которые я читаю». Не добавляй книги, список, кнопки, стили или JavaScript и не меняй остальные части каркаса. Покажи, какие строки нужно добавить.",
    steps: [
      "Откройте index.html в VS Code: в main должен быть пустой каркас.",
      "Скопируйте запрос в чат внешнего ИИ-сервиса, приложив или вставив содержимое index.html.",
      "Внесите в index.html только предложенный заголовок и описание; styles.css пока не трогайте.",
      "Сохраните index.html и обновите открытую локальную страницу: нажмите F5."
    ],
    result: "В браузере видны заголовок «Мои книги» и короткое описание. Карточек, кнопок и действий пока нет.",
    ifNot: "Если текст не появился, проверьте сохранение index.html и что файл не называется index.html.txt. Не меняйте styles.css ради этой проблемы.",
    files: ["index.html"],
    checklist: ["Заголовок «Мои книги» виден в браузере после обновления", "Показано короткое описание", "Остальной каркас не удалён", "Книг и кнопок нет"]
  },
  "lesson-2": {
    type: "Урок 2 · Содержимое",
    title: "Вывести три книги с данными в index.html",
    summary: "К этому уроку в index.html уже есть заголовок и описание из урока 1. Оставляем их и добавляем три статические записи: название, автор и статус чтения. Пока никаких кнопок и JavaScript.",
    example: "Запрос для внешнего ИИ-сервиса (не ответ ИИ внутри сайта): Продолжи мой проект «Мои книги». В index.html уже есть заголовок и описание. Под ними добавь три примера книг с названием, автором и статусом чтения. Не удаляй уже сделанный заголовок и описание, не добавляй форму, кнопки и script.js. Покажи изменения только для index.html.",
    steps: [
      "Найдите в index.html блок заголовка и описания из урока 1.",
      "Передайте внешний ИИ-сервису этот файл и запрос ниже.",
      "Добавьте только три записи и сохраните index.html.",
      "Обновите страницу и проверьте название, автора и статус у каждой записи."
    ],
    result: "Под заголовком и описанием на странице видны три книги с названием, автором и статусом. Кнопок нет.",
    ifNot: "Если записи не появились или заголовок пропал, откройте index.html и сравните его с прошлым шагом. Не меняйте стили — оформление будет в уроке 3.",
    files: ["index.html"],
    checklist: ["Заголовок и описание урока 1 остались", "На странице три книги", "У каждой книги указаны название, автор и статус", "Форма и кнопки не добавлены"]
  },
  "lesson-3": {
    type: "Урок 3 · Оформление",
    title: "Настроить адаптивные стили карточек",
    summary: "К этому уроку index.html содержит заголовок, описание и три записи. Меняем только внешний вид: styles.css и, если ссылка уже есть, строку подключения к нему в index.html. Содержимое и структуру книг не переписываем.",
    example: "Запрос для внешнего ИИ-сервиса (не ответ ИИ внутри сайта): В проекте «Мои книги» уже есть index.html с заголовком, описанием и тремя книгами. В styles.css сделай аккуратный фон, читаемые контрастные цвета и отступы. Покажи карточки книг по несколько в ряд на широком экране и одну под другой на узком, без прокрутки вбок. Не меняй названия и данные книг, не добавляй библиотеки и JavaScript.",
    steps: [
      "Проверьте, что в head index.html есть ссылка на styles.css.",
      "Передайте внешнему ИИ-сервису index.html и styles.css вместе с запросом.",
      "Внесите предложенные стили в styles.css; не заменяйте index.html целиком.",
      "Проверьте широкое окно, затем сузьте его примерно до ширины телефона."
    ],
    result: "Текст читается, карточки оформлены и записи не выходят за ширину узкого окна.",
    ifNot: "Если стили не появились, проверьте точное имя styles.css рядом с index.html и его подключение. Не добавляйте второй CSS-файл.",
    files: ["index.html", "styles.css"],
    checklist: ["styles.css подключён к index.html", "Текст читается", "Карточки отделены друг от друга", "При узкой ширине нет прокрутки вбок"]
  },
  "lesson-4": {
    type: "Урок 4 · Действие",
    title: "Связать форму и JavaScript для добавления книги",
    summary: "Список пока статический. Добавляем первое действие: поле для названия и кнопку в index.html, обработчик в script.js. LocalStorage и удаление пока не нужны.",
    example: "Запрос для внешнего ИИ-сервиса (не ответ ИИ внутри сайта): Продолжи «Мои книги». В index.html добавь подписанное поле «Название книги», кнопку «Добавить» и подключение к script.js. В script.js сделай обработку формы: введённая книга появляется в списке без перезагрузки, пробелы считаются пустой строкой и не добавляются. Не добавляй сервер, внешние библиотеки и localStorage; в styles.css меняй только минимально нужное для новой формы.",
    steps: [
      "Создайте script.js в папке проекта, если его нет.",
      "Скопируйте запрос во внешний ИИ-сервис и передайте ему index.html, styles.css и script.js.",
      "Добавьте форму и обработчик в указанные файлы; не создавайте сервер или библиотеки.",
      "Сохраните файлы, обновите страницу и выполните два теста: с названием и с пустым полем."
    ],
    result: "Книга вводится и появляется в списке без перезагрузки; пустая запись не появляется.",
    ifNot: "Проверьте подключение script.js перед закрывающим body и точный текст ошибки в консоли браузера. Не добавляйте localStorage и удаление до урока 5.",
    files: ["index.html", "styles.css", "script.js"],
    checklist: ["У поля есть подпись", "Книга добавляется без перезагрузки", "Пустая или состоящая из пробелов запись не добавляется", "script.js подключён"]
  },
  "lesson-5": {
    type: "Урок 5 · Сохранение",
    title: "Сохранить и удалить книги через localStorage",
    summary: "Теперь добавление работает в текущей сессии, но обновление страницы может сбросить новые записи. Добавляем сохранение в localStorage этого браузера и удаление. Учебные записи и оформление не заменяем.",
    example: "Запрос для внешнего ИИ-сервиса (не ответ ИИ внутри сайта): В проекте «Мои книги» уже есть форма добавления и script.js. Сохрани список в localStorage и загружай сохранённые записи при открытии страницы. Добавь у каждой записи кнопку «Удалить», которая удаляет именно эту запись и обновляет сохранение. Не отправляй данные в интернет и не меняй серверную логику или общий вид страницы.",
    steps: [
      "Передайте внешнему ИИ-сервису index.html и script.js с уже работающим добавлением.",
      "Внесите только сохранение, загрузку и удаление в script.js и минимальные элементы кнопок.",
      "Добавьте тестовую книгу и обновите страницу — запись должна остаться.",
      "Удалите тестовую книгу, обновите страницу — она не должна вернуться."
    ],
    result: "Новая книга сохраняется после обновления, удалённая запись не возвращается. Данные остаются в этом браузере.",
    ifNot: "Проверьте разрешение localStorage в браузере и не используйте режим очистки данных при тесте. Если запись вернулась после удаления, проверьте обновление сохранённого массива в script.js.",
    files: ["script.js", "index.html", "styles.css"],
    checklist: ["Новая книга остаётся после обновления", "У записей есть кнопка «Удалить»", "Удалённая запись не возвращается после обновления", "Данные объяснены как локальные"]
  },
  "lesson-6": {
    type: "Урок 6 · Финал",
    title: "Проверить проект по критериям перед размещением",
    summary: "Функции уже собраны по предыдущим урокам. Сейчас не добавляем новые возможности: проверяем текущие файлы, исправляем только понятные мелкие проблемы и отмечаем пункт чек-листа по наблюдаемому результату.",
    example: "Запрос для внешнего ИИ-сервиса (не ответ ИИ внутри сайта): Проверь проект «Мои книги» в index.html, styles.css и script.js. Не переписывай проект целиком и не добавляй новые функции или публикацию. Для каждого пункта — клавиатурное управление, подпись поля, узкий экран, добавление, удаление, localStorage и отсутствие ошибок консоли — назови проблему, если она есть, предложи одно небольшое исправление и способ проверки в браузере. Не запрашивай пароль или секреты.",
    steps: [
      "Передайте внешнему ИИ-сервису все три файла и запрос для локальной проверки.",
      "Проверьте клавиатуру, подписи, узкий экран и действия сами; для сложной проблемы используйте точный текст ошибки.",
      "Внесите только исправление, которое понимаете, и сразу повторите соответствующий тест.",
      "Публикацию не выполняйте автоматически: о размещении — отдельный выбор сервиса и инструкция."
    ],
    result: "Локально проверены клавиатура, подписи, узкий экран, добавление, удаление и сохранение. Сайт не считается опубликованным.",
    ifNot: "Если пункт не пройден, запишите ожидаемое действие и то, что произошло. Попросите во внешнем ИИ-сервисе исправить только эту проблему.",
    files: ["index.html", "styles.css", "script.js"],
    checklist: ["Основные элементы доступны с клавиатуры", "На узком экране нет прокрутки вбок", "Добавление, удаление и сохранение проверены", "Нет личных данных и секретов", "Публикация не заявлена без реального размещения"]
  }
};

const lessonModal = document.getElementById("lesson-modal");
const lessonModalClose = lessonModal.querySelector(".lesson-modal-close");
const lessonModalType = document.getElementById("lesson-modal-type");
const lessonModalTitle = document.getElementById("lesson-modal-title");
const lessonModalSummary = document.getElementById("lesson-modal-summary");
const lessonModalExample = document.getElementById("lesson-modal-example");
const lessonModalFiles = document.getElementById("lesson-modal-files");
const lessonModalSteps = document.getElementById("lesson-modal-steps");
const lessonModalResult = document.getElementById("lesson-modal-result");
const lessonModalHelp = document.getElementById("lesson-modal-help");
const lessonModalChecklist = document.getElementById("lesson-modal-checklist");
const lessonModalCopy = lessonModal.querySelector("[data-copy-example]");
const lessonModalReturn = lessonModal.querySelector(".lesson-modal-return");
let lessonModalOpener = null;
let lessonModalLesson = null;
let lessonModalNavigatingToLesson = false;

document.querySelectorAll("[data-lesson-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    const details = lessonDetails[button.dataset.lessonDetail];
    if (!details) return;
    lessonModalOpener = button;
    lessonModalLesson = button.closest(".lesson");
    lessonModalCopy.textContent = "Скопировать запрос";

    lessonModalType.textContent = details.type;
    lessonModalTitle.textContent = details.title;
    lessonModalSummary.textContent = details.summary;
    lessonModalExample.textContent = details.example;
    lessonModalFiles.replaceChildren(
      ...details.files.map((file) => {
        const li = document.createElement("li");
        li.textContent = file;
        return li;
      })
    );
    lessonModalSteps.replaceChildren(
      ...details.steps.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      })
    );
    lessonModalResult.textContent = details.result;
    lessonModalHelp.textContent = details.ifNot;
    lessonModalChecklist.replaceChildren(
      ...details.checklist.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      })
    );

    lessonModal.showModal();
    lessonModalClose.focus();
  });
});

lessonModalClose.addEventListener("click", () => lessonModal.close());

lessonModal.addEventListener("click", (event) => {
  if (event.target === lessonModal) {
    lessonModal.close();
  }
});

lessonModalCopy.addEventListener("click", async () => {
  const text = lessonModalExample.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.append(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  lessonModalCopy.textContent = "Скопировано";
});

lessonModalReturn.addEventListener("click", () => {
  const lesson = lessonModalLesson;
  lessonModalNavigatingToLesson = true;
  lessonModal.close();
  if (lesson) {
    lesson.scrollIntoView({ behavior: "smooth", block: "start" });
    lesson.setAttribute("tabindex", "-1");
    lesson.focus({ preventScroll: true });
  }
});

lessonModal.addEventListener("close", () => {
  if (!lessonModalNavigatingToLesson && lessonModalOpener && document.contains(lessonModalOpener)) {
    lessonModalOpener.focus({ preventScroll: true });
  }
  lessonModalNavigatingToLesson = false;
});

document.querySelectorAll("[data-simulation-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const exercise = button.closest(".onsite-exercise");
    const result = exercise?.querySelector("[data-simulation-result]");
    if (!result) return;
    const isHidden = result.hidden;
    result.hidden = !isHidden;
    button.textContent = isHidden ? "Скрыть учебный пример" : "Показать учебный пример";
    button.setAttribute("aria-expanded", String(isHidden));
  });
});

function openLinkedDetails() {
  if (!window.location.hash) return;
  const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  target?.closest("details")?.setAttribute("open", "");
  if (target?.matches("#glossary, #prompt-library")) {
    target.querySelector("details")?.setAttribute("open", "");
  }
}

window.addEventListener("hashchange", openLinkedDetails);
openLinkedDetails();

document.querySelectorAll(".copy-button").forEach((button) => {
  const originalText = button.textContent;
  let resetTimer;
  let actionId = 0;

  const scheduleReset = () => {
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      button.textContent = originalText;
    }, 1800);
  };

  button.addEventListener("click", async () => {
    const currentAction = ++actionId;
    const source = document.getElementById(button.dataset.copy);
    if (!source) {
      button.textContent = "Текст не найден";
      scheduleReset();
      return;
    }

    scheduleReset();
    try {
      const copyRequest = navigator.clipboard.writeText(source.textContent.trim());
      if (currentAction === actionId) {
        button.textContent = "Скопировано";
      }
      await copyRequest;
    } catch {
      if (currentAction !== actionId) {
        return;
      }
      const temporaryField = document.createElement("textarea");
      temporaryField.value = source.textContent.trim();
      temporaryField.setAttribute("readonly", "");
      temporaryField.style.position = "fixed";
      temporaryField.style.opacity = "0";
      document.body.append(temporaryField);
      temporaryField.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        temporaryField.remove();
      }
      button.textContent = copied ? "Скопировано" : "Не удалось скопировать";
    }
  });
});

const promptGoal = document.getElementById("prompt-goal");
const promptContext = document.getElementById("prompt-context");
const promptConstraints = document.getElementById("prompt-constraints");
const promptProject = document.getElementById("prompt-project");
const promptResult = document.getElementById("prompt-result");
const promptBuilderOutput = document.getElementById("prompt-builder-output");

function finishSentence(text) {
  const cleaned = text.trim();
  if (!cleaned) return "";
  return /[.!?]$/.test(cleaned) ? cleaned : `${cleaned}.`;
}

function updatePromptBuilder() {
  const goal = promptGoal.value.trim();
  const context = promptContext.value.trim();
  const constraints = promptConstraints.value.trim();
  const parts = [
    `Проект: ${finishSentence(promptProject.value)}`
  ];

  if (context) parts.push(`Контекст: ${finishSentence(context)}`);
  if (goal) parts.push(`Цель: ${finishSentence(goal)}`);
  else parts.push("Цель не указана.");
  if (constraints) parts.push(`Ограничения: ${finishSentence(constraints)}`);
  parts.push(`Формат ответа: ${finishSentence(promptResult.value)}`);

  promptBuilderOutput.textContent = parts.join("\n\n");
}

[promptGoal, promptContext, promptConstraints, promptProject, promptResult].forEach((field) => {
  field.addEventListener("input", updatePromptBuilder);
  field.addEventListener("change", updatePromptBuilder);
});

updatePromptBuilder();

const progressStorageKey = "vibecode-course-progress";
const lessonCheckboxes = [...document.querySelectorAll("[data-lesson-id]")]
  .map((checkbox) => checkbox);
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.getElementById("progress-track");
const continueLink = document.getElementById("continue-link");
const projectContinueLink = document.getElementById("project-continue-link");
const continueTitleText = document.getElementById("continue-title-text");
const progressStorageNote = document.getElementById("progress-storage-note");
const taskProgressText = document.getElementById("task-progress-text");
const progressNextNote = document.getElementById("progress-next-note");
const progressNextLink = document.getElementById("progress-next-link");
const taskCheckboxes = [...document.querySelectorAll("[data-task-id]")];
const taskStorageKey = "vibecode-course-tasks-v1";
const courseStageLinks = [...document.querySelectorAll(".course-sidenav [data-route-stage]")];
const courseSidenav = document.querySelector(".course-sidenav");
const courseStageProgressSelectors = {
  1: { selectors: ['[data-lesson-id="foundation-1"]'], unit: "урока" },
  2: {
    selectors: ['[data-lesson-id="foundation-2"]', '[data-lesson-id="foundation-3"]', '[data-lesson-id="foundation-4"]', '[data-lesson-id="foundation-5"]'],
    unit: "уроков"
  },
  3: { selectors: ['[data-lesson-id="foundation-6"]'], unit: "урока" },
  4: {
    selectors: ['[data-lesson-id="lesson-1"]', '[data-lesson-id="lesson-2"]', '[data-lesson-id="lesson-3"]', '[data-lesson-id="lesson-4"]', '[data-lesson-id="lesson-5"]', '[data-lesson-id="lesson-6"]'],
    unit: "уроков"
  },
  5: { selectors: ['[data-task-id="practice-improve"]', '[data-task-id="practice-check"]'], unit: "заданий" }
};

function getLessonState(id) {
  const lesson = lessonCheckboxes.find((checkbox) => checkbox.dataset.lessonId === id);
  const task = taskCheckboxes.find((checkbox) => checkbox.dataset.taskId === id);
  const lessonDone = Boolean(lesson?.checked);
  const taskDone = Boolean(task?.checked);

  if (!lesson && task) {
    return { phase: taskDone ? "completed" : "incomplete", lessonDone: false, taskDone };
  }

  if (!task) {
    return { phase: lessonDone ? "completed" : "incomplete", lessonDone, taskDone: false };
  }

  if (lessonDone && taskDone) {
    return { phase: "completed", lessonDone, taskDone };
  }

  if (lessonDone !== taskDone) {
    return { phase: "practice", lessonDone, taskDone };
  }

  return { phase: "incomplete", lessonDone, taskDone };
}

function updateCourseStageProgress() {
  const getItems = (stageNumber) => {
    const stage = courseStageProgressSelectors[stageNumber];
    const selectors = stage?.selectors || [];
    return selectors.flatMap((selector) => [...document.querySelectorAll(selector)]);
  };
  const getItemId = (item) => item.dataset.lessonId || item.dataset.taskId;
  const countCompleted = (items) => items.filter((item) => getLessonState(getItemId(item)).phase === "completed").length;
  const isComplete = (items) => items.length > 0 && countCompleted(items) === items.length;

  courseStageLinks.forEach((link) => {
    const stage = courseStageProgressSelectors[link.dataset.routeStage];
    const items = getItems(link.dataset.routeStage);
    const completed = countCompleted(items);
    const stageIsComplete = isComplete(items);
    const progress = link.querySelector("[data-route-progress]");
    const marker = link.querySelector(".route-marker");
    const title = link.querySelector(".route-copy strong").textContent.trim();
    const goalElement = link.querySelector(".route-copy small");
    const goal = goalElement?.textContent.trim();

    const progressLabel = `${completed} из ${items.length} ${stage?.unit || ""}`;
    progress.textContent = progressLabel;
    progress.setAttribute("aria-label", `Отмечено ${progressLabel}`);
    marker.textContent = stageIsComplete ? "✓" : link.dataset.routeStage;
    link.classList.toggle("route-stage-complete", stageIsComplete);
    link.querySelector("[data-route-state]").textContent = stageIsComplete ? "Завершён" : "Впереди";
    link.setAttribute(
      "aria-label",
      `${title}.${goal ? ` ${goal}.` : ""} Отмечено ${progressLabel}.${stageIsComplete ? " Этап завершён." : ""}`
    );
  });

  const firstIncompleteStage = courseStageLinks.find((link) =>
    !isComplete(getItems(link.dataset.routeStage))
  );
  const currentStage = firstIncompleteStage;
  courseStageLinks.forEach((link) => {
    const isComplete = link.classList.contains("route-stage-complete");
    const isCurrent = link === currentStage;
    if (isCurrent) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
    const state = link.querySelector("[data-route-state]");
    state.textContent = isCurrent ? "Текущий этап" : isComplete ? "Завершён" : "Впереди";
  });

  const setStageNext = (stageNumber, href, text) => {
    const link = document.querySelector(`[data-stage-next="${stageNumber}"]`);
    if (!link) return;
    link.href = href;
    link.textContent = text;
  };

  const setLessonStageNext = (stageNumber, lessonIds) => {
    const nextLesson = lessonIds
      .map((lessonId) => lessonCheckboxes.find((checkbox) => checkbox.dataset.lessonId === lessonId))
      .find((checkbox) => checkbox && getLessonState(checkbox.dataset.lessonId).phase !== "completed");

    if (nextLesson) {
      const lessonId = nextLesson.dataset.lessonId;
      const state = getLessonState(lessonId);
      setStageNext(
        stageNumber,
        `#${lessonId}`,
        state.phase === "practice"
          ? `Следующий шаг: задание урока ${lessonId.replace(/(?:foundation-|lesson-)/, "")}`
          : `Следующий шаг: ${lessonNames[lessonId]}`
      );
      return true;
    }
    return false;
  };

  if (!setLessonStageNext(1, ["foundation-1", "foundation-2", "foundation-3", "foundation-4", "foundation-5", "foundation-6"])) {
    setStageNext(1, "#setup-guide", "Следующий шаг: подготовка проекта «Мои книги»");
  }
  if (!setLessonStageNext(2, ["foundation-2", "foundation-3", "foundation-4", "foundation-5"])) {
    setStageNext(2, "#foundation-6", "Следующий шаг: урок 6 · безопасность");
  }
  if (!setLessonStageNext(3, ["foundation-6"])) {
    setStageNext(3, "#setup-guide", "Следующий шаг: подготовка проекта «Мои книги»");
  }
  if (!setLessonStageNext(4, ["lesson-1", "lesson-2", "lesson-3", "lesson-4", "lesson-5", "lesson-6"])) {
    const firstIncompletePractice = ["practice-improve", "practice-check"]
      .map((taskId) => taskCheckboxes.find((checkbox) => checkbox.dataset.taskId === taskId))
      .find((checkbox) => checkbox && !checkbox.checked);
    if (firstIncompletePractice) {
      setStageNext(
        4,
        `#${firstIncompletePractice.dataset.taskId}`,
        firstIncompletePractice.dataset.taskId === "practice-improve"
          ? "Следующий шаг: упражнение «Улучши запрос»"
          : "Следующий шаг: упражнение «Проверь ответ ИИ»"
      );
    } else {
      setStageNext(4, "#practice-lab", "Следующий шаг: повторить итоговую проверку");
    }
  }

  const firstIncompletePractice = ["practice-improve", "practice-check"]
    .map((taskId) => taskCheckboxes.find((checkbox) => checkbox.dataset.taskId === taskId))
    .find((checkbox) => checkbox && !checkbox.checked);
  if (firstIncompletePractice) {
    setStageNext(
      5,
      `#${firstIncompletePractice.dataset.taskId}`,
      firstIncompletePractice.dataset.taskId === "practice-improve"
        ? "Следующий шаг: упражнение «Улучши запрос»"
        : "Следующий шаг: упражнение «Проверь ответ ИИ»"
    );
  } else {
    const aiBasicsComplete = isComplete(getItems(1)) && isComplete(getItems(2)) && isComplete(getItems(3));
    const projectLessonsComplete = isComplete(getItems(4));
    const publishChecklistItems = [...document.querySelectorAll("[data-publish-checklist-item]")];
    const projectChecklistComplete = publishChecklistItems.length > 0
      && publishChecklistItems.every((item) => item.checked);
    const projectComplete = projectLessonsComplete && projectChecklistComplete;
    if (aiBasicsComplete && projectComplete) {
      setStageNext(5, "#practice-lab", "Курс завершён · повторить итоговую проверку");
    } else if (!aiBasicsComplete) {
      setStageNext(5, "#foundation-1", "Контрольные задания завершены · пройдите основы ИИ");
    } else {
      setStageNext(5, "#lesson-1", "Контрольные задания завершены · завершите дополнительный проект");
    }
  }

  document.querySelectorAll("[data-stage-progress]").forEach((progress) => {
    const stage = courseStageProgressSelectors[progress.dataset.stageProgress];
    const items = getItems(progress.dataset.stageProgress);
    const completed = countCompleted(items);
    const progressLabel = `${completed} из ${items.length} ${stage?.unit || ""}`;
    progress.textContent = progressLabel.trim();
    progress.setAttribute("aria-label", `Отмечено ${progressLabel}`);
  });

}

function updateCourseSidenavPosition() {
  if (!courseSidenav) return;

  const top = Math.max(94, (window.innerHeight + 78 - courseSidenav.offsetHeight) / 2);
  courseSidenav.style.setProperty("--course-sidenav-sticky-top", `${top}px`);
}

const lessonNames = {
  "foundation-1": "Урок 1 · Проверить возможности ИИ одним примером",
  "foundation-2": "Урок 2 · Составить запрос с целью и форматом ответа",
  "foundation-3": "Урок 3 · Уточнить расплывчатый запрос до плана",
  "foundation-4": "Урок 4 · Проверить ответ ИИ по надёжному источнику",
  "foundation-5": "Урок 5 · Составить безопасный план из заданных условий",
  "foundation-6": "Урок 6 · Удалить личные данные из запроса",
  "lesson-1": "Урок 1 · Добавить заголовок и описание на пустую страницу",
  "lesson-2": "Урок 2 · Вывести три книги с данными в index.html",
  "lesson-3": "Урок 3 · Настроить адаптивные стили карточек",
  "lesson-4": "Урок 4 · Связать форму и JavaScript для добавления книги",
  "lesson-5": "Урок 5 · Сохранить и удалить книги через localStorage",
  "lesson-6": "Урок 6 · Проверить проект по критериям перед размещением"
};

function getFirstIncompleteLesson() {
  return lessonCheckboxes.find((checkbox) =>
    getLessonState(checkbox.dataset.lessonId).phase !== "completed"
  );
}

function updateProjectContinueLink(title, href) {
  if (!projectContinueLink) return;
  projectContinueLink.href = href;
  projectContinueLink.textContent = `Перейти: ${title}`;
}

function updateContinueLink() {
  const firstIncomplete = getFirstIncompleteLesson();
  let title;
  let href;
  let projectTitle;

  if (firstIncomplete) {
    const lessonId = firstIncomplete.dataset.lessonId;
    const state = getLessonState(lessonId);
    title = state.phase === "practice"
      ? `Задание: ${lessonNames[lessonId].replace(/^Урок \d+ · /, "")}`
      : lessonNames[lessonId];
    href = `#${lessonId}`;
    projectTitle = title;
  } else {
    const nextChecklistItem = [...document.querySelectorAll("[data-publish-checklist-item]")]
      .find((checkbox) => !checkbox.checked);
    const nextPracticeTask = taskCheckboxes.find((checkbox) =>
      ["practice-improve", "practice-check"].includes(checkbox.dataset.taskId) && !checkbox.checked
    );

    if (nextChecklistItem) {
      title = "Этап 4 · Пройдите чек-лист проекта";
      href = "#publish-checklist-title";
      projectTitle = "пройти чек-лист проекта";
    } else if (nextPracticeTask) {
      title = "Этап 5 · Итоговая проверка и повторение";
      href = "#practice-lab";
      projectTitle = "повторить итоговые упражнения";
    } else {
      title = "Курс завершён · материалы доступны для повторения";
      href = "#practice-lab";
      projectTitle = "повторить материалы курса";
    }
  }

  if (continueTitleText) continueTitleText.textContent = title;
  if (continueLink) continueLink.href = href;
  if (projectContinueLink) updateProjectContinueLink(projectTitle, href);
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressStorageKey));
    return Array.isArray(saved) ? saved.filter((item) => typeof item === "string") : [];
  } catch {
    progressStorageNote.textContent = "Браузер не разрешил прочитать прогресс. Отметки будут работать, но не сохранятся.";
    return [];
  }
}

function readTaskProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(taskStorageKey));
    return Array.isArray(saved) ? saved.filter((item) => typeof item === "string") : [];
  } catch {
    progressStorageNote.textContent = "Браузер не разрешил прочитать прогресс. Отметки будут работать, но не сохранятся.";
    return [];
  }
}

function setStoredProgressId(storageKey, id, checked) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    const completedIds = Array.isArray(saved)
      ? saved.filter((item) => typeof item === "string")
      : [];
    const nextCompletedIds = checked
      ? [...new Set([...completedIds, id])]
      : completedIds.filter((completedId) => completedId !== id);
    localStorage.setItem(storageKey, JSON.stringify(nextCompletedIds));
  } catch {
    if (storageKey === progressStorageKey || storageKey === taskStorageKey) {
      progressStorageNote.textContent = "Браузер не разрешил сохранить прогресс. Отметки пропадут после закрытия или обновления страницы.";
    }
  }
}

function updateProgress() {
  const total = lessonCheckboxes.length;
  const completed = lessonCheckboxes.filter((checkbox) => checkbox.checked).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const completedTasks = taskCheckboxes
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.dataset.taskId);
  const taskTotal = taskCheckboxes.length;

  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${completed} из ${total} уроков`;
  taskProgressText.textContent = `Задания: ${completedTasks.length} из ${taskTotal} выполнено · осталось ${taskTotal - completedTasks.length}.`;
  progressTrack.setAttribute("aria-valuemax", String(total));
  progressTrack.setAttribute("aria-valuenow", String(completed));
  progressTrack.setAttribute("aria-valuetext", `${completed} из ${total} уроков выполнено`);

  const firstIncomplete = getFirstIncompleteLesson();
  lessonCheckboxes.forEach((checkbox) => {
    const lesson = checkbox.closest(".lesson");
    const isCompleted = getLessonState(checkbox.dataset.lessonId).phase === "completed";
    lesson.classList.toggle("lesson-completed", isCompleted);
    lesson.classList.toggle("lesson-current", checkbox === firstIncomplete && !isCompleted);
  });

  updateContinueLink();
  updateCourseStageProgress();
  updateProgressNextHint();
}

function updateProgressNextHint() {
  if (!progressNextNote || !progressNextLink) return;
  const foundationIds = ["foundation-1", "foundation-2", "foundation-3", "foundation-4", "foundation-5", "foundation-6"];
  const foundationComplete = foundationIds.every((id) => getLessonState(id).phase === "completed");
  const firstIncomplete = getFirstIncompleteLesson();
  const checklist = [...document.querySelectorAll("[data-publish-checklist-item]")];
  const allComplete = !firstIncomplete && taskCheckboxes.every((item) => item.checked)
    && checklist.every((item) => item.checked);

  if (allComplete) {
    progressNextNote.textContent = "Всё завершено! Вы прошли уроки, задания и проверку проекта.";
    return;
  }
  if (foundationComplete) {
    progressNextNote.textContent = "Основной курс завершён! Проект «Мои книги» — по желанию: ";
    progressNextLink.href = "#setup-guide";
    progressNextLink.textContent = "перейти к первому шагу проекта";
    progressNextNote.append(progressNextLink);
    return;
  }
  if (firstIncomplete) {
    const id = firstIncomplete.dataset.lessonId;
    progressNextLink.href = `#${id}`;
    progressNextLink.textContent = lessonNames[id];
    progressNextNote.replaceChildren(document.createTextNode("Следующий урок: "), progressNextLink);
  }
}

function handleLessonProgressChange(event) {
  setStoredProgressId(progressStorageKey, event.currentTarget.dataset.lessonId, event.currentTarget.checked);
  updateProgress();
}

function handleTaskProgressChange(event) {
  setStoredProgressId(taskStorageKey, event.currentTarget.dataset.taskId, event.currentTarget.checked);
  updateProgress();
}

const savedProgress = readProgress();
lessonCheckboxes.forEach((checkbox) => {
  checkbox.checked = savedProgress.includes(checkbox.dataset.lessonId);
  checkbox.addEventListener("change", handleLessonProgressChange);
});

const savedTasks = readTaskProgress();
taskCheckboxes.forEach((checkbox) => {
  checkbox.checked = savedTasks.includes(checkbox.dataset.taskId);
  checkbox.addEventListener("change", handleTaskProgressChange);
});

updateProgress();

window.addEventListener("storage", (event) => {
  if (event.key === progressStorageKey || event.key === null) {
    const progress = readProgress();
    lessonCheckboxes.forEach((checkbox) => {
      checkbox.checked = progress.includes(checkbox.dataset.lessonId);
    });
  }
  if (event.key === taskStorageKey || event.key === null) {
    const taskProgress = readTaskProgress();
    taskCheckboxes.forEach((checkbox) => {
      checkbox.checked = taskProgress.includes(checkbox.dataset.taskId);
    });
  }
  if (event.key === progressStorageKey || event.key === taskStorageKey || event.key === null) {
    updateProgress();
  }
});

const lessonViewButtons = [...document.querySelectorAll("[data-lesson-view]")];
const lessonViewPosition = document.querySelector("[data-lesson-position]");
const courseLessons = lessonCheckboxes
  .map((checkbox) => checkbox.closest(".lesson"))
  .filter(Boolean);
let lessonViewMode = "all";
let activeCourseLesson = getFirstIncompleteLesson()?.closest(".lesson") || courseLessons[0] || null;
let allLessonsPageHeight = document.documentElement.scrollHeight;

courseLessons.forEach((lesson) => {
  const navigation = document.createElement("nav");
  navigation.className = "lesson-step-navigation";
  navigation.setAttribute("aria-label", "Переход между уроками");
  navigation.hidden = true;

  const previous = document.createElement("button");
  previous.type = "button";
  previous.textContent = "Назад";
  previous.dataset.lessonStep = "previous";

  const position = document.createElement("span");
  position.className = "lesson-step-position";

  const next = document.createElement("button");
  next.type = "button";
  next.dataset.lessonStep = "next";

  navigation.append(previous, position, next);
  lesson.append(navigation);

  previous.addEventListener("click", () => moveCourseLesson(-1));
  next.addEventListener("click", () => moveCourseLesson(1));
});

function renderLessonView() {
  const activeIndex = Math.max(0, courseLessons.indexOf(activeCourseLesson));
  const activeIsProjectLesson = activeCourseLesson?.id.startsWith("lesson-");
  const activeStageIndex = activeIsProjectLesson ? activeIndex - 6 : activeIndex;
  const stagePosition = activeCourseLesson
    ? `${activeIsProjectLesson ? "Проект «Мои книги»" : "Основной курс"} · урок ${activeStageIndex + 1} из 6 · ${activeIndex + 1} из ${courseLessons.length}`
    : "Уроки курса";
  lessonViewButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lessonView === lessonViewMode));
  });

  courseLessons.forEach((lesson, index) => {
    lesson.hidden = lessonViewMode === "single" && lesson !== activeCourseLesson;
    const navigation = lesson.querySelector(".lesson-step-navigation");
    navigation.hidden = lessonViewMode !== "single";
    const previous = navigation.querySelector('[data-lesson-step="previous"]');
    const position = navigation.querySelector(".lesson-step-position");
    const next = navigation.querySelector('[data-lesson-step="next"]');
    const id = lesson.id;
    const isLastMainLesson = id === "foundation-6";

    previous.disabled = index === 0;
    const projectLesson = id.startsWith("lesson-");
    const stageLessonNumber = projectLesson ? index - 6 + 1 : index + 1;
    position.textContent = `${projectLesson ? "Проект" : "Основной курс"} · урок ${stageLessonNumber} из 6 · ${index + 1} из ${courseLessons.length}`;
    if (isLastMainLesson) {
      next.textContent = "Проект по желанию";
      next.dataset.projectOffer = "true";
      next.disabled = false;
    } else {
      next.textContent = "Далее";
      delete next.dataset.projectOffer;
      next.disabled = index === courseLessons.length - 1;
    }
  });

  if (lessonViewPosition) {
    lessonViewPosition.hidden = lessonViewMode !== "single";
    lessonViewPosition.textContent = stagePosition;
  }
  document.body.classList.toggle("single-lesson-view", lessonViewMode === "single");
}

function setActiveCourseLesson(lesson, { scroll = false, updateHash = false } = {}) {
  if (!courseLessons.includes(lesson)) return;
  activeCourseLesson = lesson;
  renderLessonView();
  if (updateHash) history.replaceState(null, "", `#${lesson.id}`);
  if (scroll) lesson.scrollIntoView({ behavior: "smooth", block: "start" });
}

function moveCourseLesson(direction) {
  const currentIndex = courseLessons.indexOf(activeCourseLesson);
  if (direction > 0 && activeCourseLesson?.id === "foundation-6") {
    document.getElementById("setup-guide")?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", "#setup-guide");
    return;
  }
  const nextLesson = courseLessons[currentIndex + direction];
  if (nextLesson) setActiveCourseLesson(nextLesson, { scroll: true, updateHash: true });
}

function updateLessonViewForHash() {
  if (!window.location.hash) return;
  let target;
  try {
    target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
  } catch {
    return;
  }
  const lesson = target?.closest(".lesson");
  if (lesson && courseLessons.includes(lesson)) {
    setActiveCourseLesson(lesson);
    if (lessonViewMode === "single") {
      requestAnimationFrame(() => lesson.scrollIntoView({ block: "start" }));
    }
  }
}

lessonViewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.lessonView === lessonViewMode) return;
    const scrollPosition = window.scrollY;
    if (button.dataset.lessonView === "single") {
      activeCourseLesson = getFirstIncompleteLesson()?.closest(".lesson")
        || courseLessons[courseLessons.length - 1]
        || null;
      lessonViewMode = "single";
      renderLessonView();
      requestAnimationFrame(() => {
        const pageContent = document.querySelector(".page-content");
        const currentHeight = document.documentElement.scrollHeight;
        pageContent.style.paddingBottom = `${Math.max(0, allLessonsPageHeight - currentHeight)}px`;
        window.scrollTo({ top: scrollPosition, behavior: "auto" });
      });
      return;
    }

    lessonViewMode = "all";
    document.querySelector(".page-content").style.paddingBottom = "";
    courseLessons.forEach((lesson) => { lesson.hidden = false; });
    renderLessonView();
    requestAnimationFrame(() => {
      allLessonsPageHeight = document.documentElement.scrollHeight;
      window.scrollTo({ top: scrollPosition, behavior: "auto" });
    });
  });
});

window.addEventListener("hashchange", updateLessonViewForHash);
updateLessonViewForHash();
renderLessonView();

const quizStorageKey = "vibecode-course-quiz-mistakes-v1";
const correctQuizAnswers = {
  "quiz-ai": "no",
  "quiz-prompt": "b",
  "quiz-improve": "a",
  "quiz-check": "a",
  "quiz-use": "a",
  "quiz-safety": "b",
  "quiz-improve-practice": "a",
  "quiz-check-practice": "b",
  "prompt-coach": "a"
};
const quizRepeatButton = document.getElementById("quiz-repeat");
const quizRepeatStatus = document.getElementById("quiz-repeat-status");
const quizRepeatSession = document.getElementById("quiz-repeat-session");
const quizRepeatQuestion = document.getElementById("quiz-repeat-question");
const quizRepeatCounter = document.getElementById("quiz-repeat-counter");
const quizRepeatNext = document.getElementById("quiz-repeat-next");
const quizRepeatExit = document.getElementById("quiz-repeat-exit");
let quizMistakes = new Set();
let quizStorageError = false;
let repeatQueue = [];
let repeatIndex = 0;

try {
  const savedQuizMistakes = JSON.parse(localStorage.getItem(quizStorageKey));
  if (Array.isArray(savedQuizMistakes)) {
    quizMistakes = new Set(savedQuizMistakes.filter((item) => item in correctQuizAnswers));
  }
} catch {
  quizStorageError = true;
  quizRepeatStatus.textContent = "Браузер не разрешил прочитать список ошибок; повтор вопросов доступен на этой странице.";
}

function saveQuizMistakes() {
  try {
    localStorage.setItem(quizStorageKey, JSON.stringify([...quizMistakes]));
    quizStorageError = false;
    return true;
  } catch {
    quizStorageError = true;
    return false;
  }
}

function updateQuizRepeat() {
  quizRepeatButton.disabled = quizMistakes.size === 0;
  quizRepeatButton.setAttribute("aria-pressed", String(!quizRepeatSession.hidden));
  quizRepeatButton.textContent = quizRepeatSession.hidden ? "Повторить вопросы с ошибками" : "Закрыть повторение";
  if (quizStorageError) {
    quizRepeatStatus.textContent = "Не удалось сохранить ошибки для следующего посещения. Повтор на этой странице доступен.";
  } else if (quizMistakes.size === 0) {
    quizRepeatStatus.textContent = "Ошибок для повтора пока нет. Если ответить неверно, вопрос появится здесь.";
  } else {
    quizRepeatStatus.textContent = `Сохранено вопросов для повтора: ${quizMistakes.size}.`;
  }
}

function closeQuizRepeat({ returnFocus = true } = {}) {
  quizRepeatSession.hidden = true;
  quizRepeatQuestion.replaceChildren();
  repeatQueue = [];
  repeatIndex = 0;
  updateQuizRepeat();
  if (returnFocus) quizRepeatButton.focus();
}

function renderRepeatQuestion() {
  const quizId = repeatQueue[repeatIndex];
  const source = document.querySelector(`.quiz-card[data-quiz-id="${quizId}"]`);
  if (!source) {
    closeQuizRepeat();
    return;
  }

  const card = source.cloneNode(true);
  card.removeAttribute("id");
  card.removeAttribute("hidden");
  card.querySelectorAll("[id]").forEach((element) => element.removeAttribute("id"));
  card.querySelectorAll("[data-quiz-check]").forEach((button) => {
    button.removeAttribute("data-quiz-check");
  });

  const repeatName = `repeat-${repeatIndex}-${quizId}`;
  card.querySelectorAll("input[type=\"radio\"]").forEach((input) => {
    input.name = repeatName;
  });
  card.querySelectorAll("[data-correct-explanation]").forEach((explanation) => {
    explanation.hidden = true;
  });
  const feedback = card.querySelector(".quiz-feedback");
  if (feedback) {
    feedback.textContent = "";
    feedback.removeAttribute("data-correct");
  }

  quizRepeatQuestion.replaceChildren(card);
  quizRepeatCounter.textContent = `Вопрос ${repeatIndex + 1} из ${repeatQueue.length}`;
  quizRepeatNext.hidden = true;
  quizRepeatNext.textContent = repeatIndex === repeatQueue.length - 1 ? "Завершить повторение" : "Следующий вопрос";

  const checkButton = card.querySelector("button");
  checkButton.addEventListener("click", () => {
    const selected = card.querySelector(`input[name="${repeatName}"]:checked`);
    if (!selected) {
      if (feedback) feedback.textContent = "Сначала выберите ответ.";
      card.querySelector("[data-correct-explanation]").hidden = true;
      return;
    }

    const isCorrect = selected.value === correctQuizAnswers[quizId];
    const explanation = card.querySelector("[data-correct-explanation]");
    if (feedback) {
      feedback.dataset.correct = String(isCorrect);
      const wrongExplanation = selected.closest("label")?.dataset.wrongExplanation;
      feedback.textContent = isCorrect
        ? "Верно!"
        : quizId === "prompt-coach" && wrongExplanation
          ? `Не совсем. ${wrongExplanation}`
          : "Не совсем. Выберите другой вариант и проверьте ещё раз.";
    }
    explanation.hidden = false;
    if (isCorrect) {
      card.querySelector("fieldset").disabled = true;
      checkButton.disabled = true;
      quizRepeatNext.hidden = false;
      quizRepeatNext.focus();
    }
  });

  quizRepeatSession.hidden = false;
  quizRepeatSession.scrollIntoView({ block: "start" });
  const firstOption = card.querySelector("input[type=\"radio\"]");
  if (firstOption) firstOption.focus({ preventScroll: true });
}

function startQuizRepeat() {
  if (quizMistakes.size === 0) return;
  repeatQueue = [...quizMistakes];
  repeatIndex = 0;
  quizRepeatSession.hidden = false;
  updateQuizRepeat();
  renderRepeatQuestion();
}

document.querySelectorAll("[data-quiz-check]").forEach((button) => {
  button.addEventListener("click", () => {
    const quizId = button.dataset.quizCheck;
    const selected = document.querySelector(`input[name="${quizId}"]:checked`);
    const feedback = document.getElementById(`feedback-${quizId}`);
    const explanation = document.querySelector(`[data-correct-explanation="${quizId}"]`);
    if (!selected) {
      feedback.textContent = "Сначала выберите ответ.";
      feedback.removeAttribute("data-correct");
      explanation.hidden = true;
      return;
    }

    const isCorrect = selected.value === correctQuizAnswers[quizId];
    feedback.dataset.correct = String(isCorrect);
    if (isCorrect) {
      quizMistakes.delete(quizId);
      feedback.textContent = "Верно!";
      explanation.hidden = false;
      const taskId = quizId === "quiz-improve-practice"
        ? "practice-improve"
        : quizId === "quiz-check-practice"
          ? "practice-check"
          : null;
      const taskCheckbox = taskId
        ? document.querySelector(`[data-task-id="${taskId}"]`)
        : null;
      if (taskCheckbox) {
        taskCheckbox.checked = true;
        updateProgress();
      }
    } else {
      quizMistakes.add(quizId);
      const wrongExplanation = selected.closest("label")?.dataset.wrongExplanation;
      if (wrongExplanation) {
        feedback.textContent = `Не совсем. ${wrongExplanation} Выберите другой вариант и проверьте ещё раз.`;
      } else {
        const correctOption = button.closest(".quiz-card")
          ?.querySelector(`input[name="${quizId}"][value="${correctQuizAnswers[quizId]}"]`);
        const correctAnswerText = correctOption?.closest("label")?.textContent.trim();
        feedback.textContent = correctAnswerText
          ? `Не совсем. Правильный ответ: ${correctAnswerText} Выберите его и проверьте ещё раз.`
          : "Не совсем. Выберите другой вариант и проверьте ещё раз.";
      }
      explanation.hidden = false;
    }
    saveQuizMistakes();
    updateQuizRepeat();
  });
});

quizRepeatButton.addEventListener("click", () => {
  if (quizMistakes.size === 0) return;
  if (!quizRepeatSession.hidden) {
    closeQuizRepeat();
  } else {
    startQuizRepeat();
  }
});

quizRepeatExit.addEventListener("click", () => closeQuizRepeat());

quizRepeatNext.addEventListener("click", () => {
  if (repeatIndex < repeatQueue.length - 1) {
    repeatIndex += 1;
    renderRepeatQuestion();
  } else {
    closeQuizRepeat({ returnFocus: false });
    quizRepeatStatus.textContent = "Повторение завершено.";
    quizRepeatButton.focus();
  }
});

updateQuizRepeat();

const glossarySearch = document.getElementById("glossary-search");
const glossaryTerms = [...document.querySelectorAll("[data-glossary-term]")];
const glossaryCount = document.getElementById("glossary-count");
const glossaryEmpty = document.getElementById("glossary-empty");

glossarySearch.addEventListener("input", () => {
  const query = glossarySearch.value.trim().toLocaleLowerCase("ru");
  if (query) document.getElementById("glossary-details").open = true;
  let visibleCount = 0;
  glossaryTerms.forEach((term) => {
    const searchableText = [
      term.textContent,
      term.dataset.glossaryAliases || ""
    ].join(" ").toLocaleLowerCase("ru");
    const matches = searchableText.includes(query);
    term.hidden = !matches;
    if (matches) visibleCount += 1;
  });
  glossaryEmpty.hidden = visibleCount !== 0;
  glossaryCount.textContent = query
    ? `Найдено терминов: ${visibleCount} из ${glossaryTerms.length}.`
    : "Показаны все термины.";
});

const publishChecklistStorageKey = "vibecode-publish-checklist";
const publishChecklistItems = [...document.querySelectorAll("[data-publish-checklist-item]")];
const publishChecklistCount = document.getElementById("publish-checklist-count");
const publishChecklistProgress = document.getElementById("publish-checklist-progress");
const publishChecklistFill = document.getElementById("publish-checklist-fill");
const publishChecklistStatus = document.getElementById("publish-checklist-status");

function readPublishChecklist() {
  try {
    const saved = JSON.parse(localStorage.getItem(publishChecklistStorageKey));
    return Array.isArray(saved) ? saved.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function updatePublishChecklist() {
  const total = publishChecklistItems.length;
  const completed = publishChecklistItems.filter((checkbox) => checkbox.checked).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  publishChecklistCount.textContent = `${completed} из ${total}`;
  publishChecklistFill.style.width = `${percent}%`;
  publishChecklistProgress.setAttribute("aria-valuemax", String(total));
  publishChecklistProgress.setAttribute("aria-valuenow", String(completed));
  publishChecklistProgress.setAttribute("aria-valuetext", `${completed} из ${total} пунктов проверено`);
  publishChecklistStatus.textContent = completed === total
    ? "Проект проверен — сайт всё ещё не опубликован."
    : completed === 0
      ? "Отметьте пункты после проверки проекта."
      : `Проверено ${completed} из ${total}. Продолжайте проверку.`;

  updateContinueLink();
  updateCourseStageProgress();
}

function handlePublishChecklistChange(event) {
  setStoredProgressId(
    publishChecklistStorageKey,
    event.currentTarget.dataset.publishChecklistItem,
    event.currentTarget.checked
  );
  updatePublishChecklist();
}

const savedPublishChecklist = readPublishChecklist();
publishChecklistItems.forEach((checkbox) => {
  checkbox.checked = savedPublishChecklist.includes(checkbox.dataset.publishChecklistItem);
  checkbox.addEventListener("change", handlePublishChecklistChange);
});

updatePublishChecklist();

window.addEventListener("storage", (event) => {
  if (event.key === publishChecklistStorageKey || event.key === null) {
    const publishChecklist = readPublishChecklist();
    publishChecklistItems.forEach((checkbox) => {
      checkbox.checked = publishChecklist.includes(checkbox.dataset.publishChecklistItem);
    });
    updatePublishChecklist();
  }
});

const beginnerTips = [
  "Меняйте только один маленький элемент за раз: так легче понять причину ошибки.",
  "Перед новой просьбой сохраните файлы — ИИ работает с тем, что лежит в папке.",
  "Если появилась ошибка, скопируйте точный текст и скажите, какое действие её вызвала.",
  "Проверяйте каждое изменение в браузере: обновление страницы часто достаточно.",
  "Не удаляйте и не заменяйте проект целиком ради мелкой правки — начинайте с нужного файла."
];

const beginnerTipText = document.getElementById("beginner-tip-text");
const nextTipButton = document.getElementById("next-tip-button");
let currentTipIndex = 0;

if (beginnerTipText && nextTipButton) {
  nextTipButton.addEventListener("click", () => {
    currentTipIndex = (currentTipIndex + 1) % beginnerTips.length;
    beginnerTipText.textContent = beginnerTips[currentTipIndex];
  });
}

const demoReplay = document.querySelector("[data-demo-replay]");
const demoMessages = [...document.querySelectorAll("[data-demo-message]")];
let demoReplayTimer;

demoReplay?.addEventListener("click", () => {
  window.clearTimeout(demoReplayTimer);
  demoMessages.forEach((message) => message.classList.remove("is-replaying"));
  demoMessages[0]?.offsetWidth;
  demoMessages.forEach((message) => message.classList.add("is-replaying"));
  demoReplayTimer = window.setTimeout(() => {
    demoMessages.forEach((message) => message.classList.remove("is-replaying"));
  }, 1100);
});

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const heroVisual = document.querySelector(".hero-visual");
const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

if (heroVisual && finePointerQuery.matches && !reduceMotionQuery.matches) {
  heroVisual.classList.add("is-tilting");

  heroVisual.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reduceMotionQuery.matches) return;

    const bounds = heroVisual.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisual.style.setProperty("--tilt-x", `${(-vertical * 2.4).toFixed(2)}deg`);
    heroVisual.style.setProperty("--tilt-y", `${(horizontal * 2.4).toFixed(2)}deg`);
  });

  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.removeProperty("--tilt-x");
    heroVisual.style.removeProperty("--tilt-y");
  });
}

window.addEventListener("resize", () => {
  updateCourseSidenavPosition();
});
updateCourseSidenavPosition();

const revealElements = document.querySelectorAll(
  ".learn-card, .prompt-card, .lesson-card, .prompt-builder"
);

if ("IntersectionObserver" in window && !reduceMotionQuery.matches) {
  revealElements.forEach((element) => element.classList.add("reveal-ready"));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -30px"
  });

  revealElements.forEach((element) => revealObserver.observe(element));
}

(function initBooksDemo() {
  const storageKey = "my-books-demo:v1";
  const defaultBooks = ["Маленький принц", "Алиса в Стране чудес", "Хоббит"];
  const form = document.getElementById("books-demo-form");
  const input = document.getElementById("books-demo-input");
  const error = document.getElementById("books-demo-error");
  const list = document.getElementById("books-demo-list");
  const count = document.getElementById("books-demo-count");
  const resetButton = document.getElementById("books-demo-reset");

  if (!form || !input || !error || !list || !count || !resetButton) return;

  function loadBooks() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(saved)) {
        const validBooks = saved.filter((title) => typeof title === "string" && title.trim());
        return validBooks.map((title) => title.trim());
      }
    } catch (storageError) {
      error.textContent = "Сохранённые данные демо повреждены. Использован начальный список.";
      error.hidden = false;
    }
    return [...defaultBooks];
  }

  let books = loadBooks();

  function bookWord(number) {
    const remainder100 = number % 100;
    const remainder10 = number % 10;
    if (remainder100 >= 11 && remainder100 <= 14) return "книг";
    if (remainder10 === 1) return "книга";
    if (remainder10 >= 2 && remainder10 <= 4) return "книги";
    return "книг";
  }

  function saveBooks() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(books));
    } catch (storageError) {
      error.textContent = "Не удалось сохранить демо в этом браузере.";
      error.hidden = false;
    }
  }

  function renderBooks() {
    list.replaceChildren();

    books.forEach((title, index) => {
      const item = document.createElement("li");
      item.className = "books-demo-item";

      const titleElement = document.createElement("span");
      titleElement.className = "books-demo-title";
      titleElement.textContent = title;

      const deleteButton = document.createElement("button");
      deleteButton.className = "books-demo-delete";
      deleteButton.type = "button";
      deleteButton.textContent = "Удалить";
      deleteButton.setAttribute("aria-label", `Удалить книгу ${title}`);
      deleteButton.addEventListener("click", () => {
        books.splice(index, 1);
        saveBooks();
        renderBooks();
      });

      item.append(titleElement, deleteButton);
      list.append(item);
    });

    count.textContent = `${books.length} ${bookWord(books.length)}`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = input.value.trim();

    if (!title) {
      error.textContent = "Введите название книги.";
      error.hidden = false;
      input.focus();
      return;
    }

    error.hidden = true;
    books.push(title);
    saveBooks();
    renderBooks();
    input.value = "";
    input.focus();
  });

  input.addEventListener("input", () => {
    if (input.value.trim()) error.hidden = true;
  });

  resetButton.addEventListener("click", () => {
    let resetFailed = false;
    try {
      localStorage.removeItem(storageKey);
    } catch (storageError) {
      error.textContent = "Не удалось сбросить сохранение демо в этом браузере.";
      error.hidden = false;
      resetFailed = true;
    }
    books = [...defaultBooks];
    if (!resetFailed) error.hidden = true;
    input.value = "";
    renderBooks();
  });

  renderBooks();
})();
