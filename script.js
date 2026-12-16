const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const lessonDetails = {
  "lesson-1": {
    type: "Урок 1 · Основы",
    title: "Что такое вайбкодинг",
    summary: "Вайбкодинг — это совместная работа: вы объясняете ИИ, чего хотите, а затем проверяете его ответ. ИИ может ошибиться, поэтому результат важно посмотреть самому. Термин «код» означает текстовые инструкции, по которым работает сайт.",
    example: "Я новичок. Объясни простыми словами, что делает эта строка: <h1>Моя первая страница</h1>. Что увидит посетитель? Если используешь сложный термин, объясни его.",
    steps: [
      "Выберите небольшой вопрос. Если у вас пока нет своего проекта, возьмите пример из запроса ниже.",
      "Напишите ИИ, что вы только начинаете и хотите получить простое объяснение, а не новый код.",
      "Прочитайте ответ и найдите в нём объяснение того, что увидит посетитель сайта.",
      "Если осталось непонятно, задайте один уточняющий вопрос: «Объясни это ещё проще и приведи пример»."
    ],
    result: "Вы можете своими словами объяснить, что строка задаёт крупный заголовок страницы. Вайбкодинг — это не «нажать кнопку и получить идеальный сайт», а задавать вопросы и проверять результат.",
    ifNot: "Попросите объяснить только одну строку и избегать специальных слов. Если термин всё же появился, спросите, что он означает. Не отправляйте в чат пароли и личные данные.",
    checklist: ["Понимаю, что ИИ помогает, но может ошибиться", "Могу попросить ИИ объяснить код", "Могу уточнить непонятное", "Проверяю ответ ИИ, а не просто копирую"]
  },
  "lesson-2": {
    type: "Урок 2 · Запросы",
    title: "Как правильно описывать задачу ИИ",
    summary: "Запрос — это сообщение с задачей для ИИ. Чем яснее вы скажете, для кого сайт, что на нём нужно и как проверить результат, тем полезнее будет ответ. «Ограничение» — это то, чего делать не нужно, например добавлять платные сервисы.",
    example: "Я новичок. Создай страницу о моём хобби: заголовок, короткое описание и три карточки с идеями. Объясни, как проверить страницу. На телефоне показывай карточки по одной. Не используй дополнительные программы.",
    steps: [
      "Сформулируйте цель: что это за страница и кому она нужна.",
      "Перечислите, что должно быть на странице: например, заголовок, описание и карточки.",
      "Добавьте пожелания и ограничения: как страница выглядит на телефоне и чего не нужно использовать.",
      "Скажите, какой ответ вам нужен: объяснение простыми словами и способ проверить результат.",
      "Попросите ИИ коротко пересказать задачу. Если он понял её неверно, поправьте запрос до создания сайта."
    ],
    result: "В ответе понятны состав страницы и дальнейшие действия. Вы можете проверить его по запросу: есть ли нужные элементы и не добавил ли ИИ то, чего вы просили избегать.",
    ifNot: "Разделите большую задачу на две: сначала попросите сделать только каркас страницы, затем добавляйте улучшения. Если ответ расплывчатый, укажите конкретные примеры того, что должно быть на странице.",
    checklist: ["Указана цель страницы", "Описаны нужные элементы", "Есть ограничения по технологиям", "Описано поведение на мобильном", "Есть способ проверить результат"]
  },
  "lesson-3": {
    type: "Урок 3 · Создание",
    title: "Как создать простой сайт",
    summary: "HTML — это разметка, то есть список содержимого страницы: заголовки, текст и кнопки. CSS — правила внешнего вида: цвета, размеры и расположение. Для первой простой страницы дополнительный язык программирования обычно не нужен.",
    example: "Я новичок. Создай простую страницу «Книги, которые я читаю» из двух файлов: index.html и styles.css. Добавь заголовок, описание и три карточки. Покажи содержимое каждого файла отдельно и объясни, куда его сохранить.",
    steps: [
      "Попросите ИИ создать простой сайт и перечислите, что должно быть на странице.",
      "Попросите показать отдельно содержимое файлов index.html и styles.css и указать имя каждого файла.",
      "Создайте папку для проекта. В обычном текстовом редакторе или VS Code создайте в ней эти два файла.",
      "Скопируйте содержимое каждого блока в файл с таким же именем и сохраните оба файла.",
      "Откройте index.html в браузере — программе для просмотра сайтов. Проверьте, что текст и оформление отображаются."
    ],
    result: "В браузере открывается страница с нужным заголовком и карточками, а CSS придаёт ей оформление. Файл index.html содержит страницу, styles.css — её внешний вид.",
    ifNot: "Проверьте, что оба файла лежат в одной папке, а имя стиля написано точно как styles.css. В Windows файл иногда незаметно сохраняется как styles.css.txt — попросите ИИ показать, как проверить расширение файла. Затем сохраните изменения и обновите страницу.",
    checklist: ["Создан файл index.html", "Элементы имеют понятные подписи", "CSS подключён к странице", "Страница открывается без ошибок", "Важная информация читается на экране"]
  },
  "lesson-4": {
    type: "Урок 4 · Запуск",
    title: "Как запускать проект и смотреть результат",
    summary: "Браузер — программа, в которой вы открываете сайты. Простой сайт можно открыть прямо из файла. Некоторым проектам нужен локальный сервер — временный запуск на вашем компьютере; если он нужен, следуйте инструкции именно для вашего проекта.",
    example: "Я новичок и пользуюсь Windows. У меня простой сайт из index.html и styles.css. Объясни, как открыть его в браузере без установки дополнительных программ и как проверить, что страница помещается в узкое окно.",
    steps: [
      "Сначала сохраните все файлы проекта. Убедитесь, что знаете папку, где лежит index.html.",
      "Для простой страницы дважды щёлкните по index.html: она должна открыться в браузере.",
      "Проверьте, что видны текст и оформление. Если есть кнопки или ссылки, нажмите на них.",
      "Сузьте окно браузера, чтобы проверить страницу на маленьком экране. Посмотрите, не приходится ли прокручивать её вбок.",
      "Если в инструкции к проекту указан сервер, попросите ИИ объяснить запуск для вашей системы по одному шагу. Не запускайте незнакомые команды, смысл которых вам не объяснили."
    ],
    result: "Страница открывается в браузере, оформление на месте, а текст и кнопки остаются доступными и в узком окне.",
    ifNot: "Обновите страницу после сохранения файлов. Если она открылась без оформления, проверьте, что styles.css находится рядом с index.html и имя файла написано без опечаток. Если видите сообщение об ошибке, скопируйте его целиком и укажите ИИ, что вы делали.",
    checklist: ["Все файлы сохранены", "index.html открывается", "Стили и скрипты загружаются", "Проверено широкое окно", "Проверено узкое окно"]
  },
  "lesson-5": {
    type: "Урок 5 · Проверка",
    title: "Как находить и исправлять ошибки",
    summary: "Ошибка — это ситуация, когда страница ведёт себя не так, как вы ожидали. Консоль — встроенный список сообщений браузера; там может появиться текст ошибки. Не нужно сразу переписывать весь сайт: сначала соберите факты.",
    example: "Я новичок. После нажатия на кнопку вижу сообщение «ReferenceError: submitButton is not defined». Объясни простыми словами, что это означает, и предложи одно небольшое исправление. Сначала скажи, какой фрагмент кода тебе показать.",
    steps: [
      "Повторите действие, после которого возникла проблема, и запишите, что вы ожидали увидеть и что произошло.",
      "Если в браузере есть сообщение об ошибке, скопируйте его полностью. Не переписывайте сообщение по памяти.",
      "Попросите ИИ объяснить сообщение простыми словами. Если ему нужен код, отправьте только относящийся к проблеме фрагмент или нужный файл.",
      "Попросите предложить одно небольшое изменение и объяснить, в каком файле и месте его сделать.",
      "Сохраните файл, обновите страницу и повторите то же действие. Так вы поймёте, исчезла ли проблема."
    ],
    result: "Вы знаете, какое действие вызвало проблему, понимаете предложенное исправление и проверили, изменилось ли поведение страницы.",
    ifNot: "Напишите ИИ точные три вещи: что нажали, что ожидали и что увидели. Приложите полный текст ошибки или снимок экрана без личных данных. Если после изменения стало хуже, отмените только последнее изменение и попросите ИИ объяснить следующий шаг.",
    checklist: ["Скопирован полный текст ошибки", "Указано, какое действие вызвало сбой", "Прикреплены нужные файлы", "Изменено только одно место", "Ошибка проверена повторно"]
  },
  "lesson-6": {
    type: "Урок 6 · Финал",
    title: "Как улучшать проект и публиковать его",
    summary: "Публикация — это размещение сайта в интернете, чтобы его могли открыть другие люди. Перед публикацией проверьте страницу и уберите личные данные. API-ключ — секретный код доступа к онлайн-сервису: его нельзя публиковать или отправлять в открытый чат. Фокус клавиатуры — рамка вокруг элемента, выбранного клавишей Tab.",
    example: "Я новичок. У меня простой сайт из index.html и styles.css. Составь список проверок перед публикацией и объясни шаг за шагом, как разместить такие файлы на [название сервиса]. Не меняй код и не проси присылать пароли или секретные ключи.",
    steps: [
      "Выберите одно небольшое улучшение, например сделать текст удобнее для чтения. Попросите ИИ объяснить изменение до того, как его вносить.",
      "Сохраните сайт и проверьте, что он открывается и на широком, и на узком экране.",
      "Уберите тестовые надписи и проверьте файлы на личные данные, пароли и API-ключи. Не добавляйте секреты в публичный сайт.",
      "Выберите сервис для размещения сайта. Попросите ИИ дать инструкцию именно для этого сервиса и объяснить каждый шаг простыми словами.",
      "После размещения откройте полученную ссылку и проверьте сайт так же, как проверяли его на компьютере."
    ],
    result: "У вас есть проверенная версия сайта, понятная инструкция для выбранного сервиса и ссылка, по которой открывается опубликованная страница. В открытых файлах нет паролей и секретных ключей.",
    ifNot: "Перепроверьте, что сервис принимает обычные файлы сайта. Если загрузка не удалась, скопируйте точный текст сообщения и название сервиса в запрос к ИИ, но удалите из сообщения пароли, ключи и личные данные.",
    checklist: ["Проект проверен на телефоне", "Видимый фокус есть у кнопок", "Нет тестовых надписей", "Секреты удалены", "Основные действия работают", "Проект готов к публикации"]
  }
};

const lessonModal = document.getElementById("lesson-modal");
const lessonModalClose = lessonModal.querySelector(".lesson-modal-close");
const lessonModalType = document.getElementById("lesson-modal-type");
const lessonModalTitle = document.getElementById("lesson-modal-title");
const lessonModalSummary = document.getElementById("lesson-modal-summary");
const lessonModalExample = document.getElementById("lesson-modal-example");
const lessonModalSteps = document.getElementById("lesson-modal-steps");
const lessonModalResult = document.getElementById("lesson-modal-result");
const lessonModalHelp = document.getElementById("lesson-modal-help");
const lessonModalChecklist = document.getElementById("lesson-modal-checklist");

document.querySelectorAll("[data-lesson-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    const details = lessonDetails[button.dataset.lessonDetail];
    if (!details) return;

    lessonModalType.textContent = details.type;
    lessonModalTitle.textContent = details.title;
    lessonModalSummary.textContent = details.summary;
    lessonModalExample.textContent = details.example;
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
  });
});

lessonModalClose.addEventListener("click", () => lessonModal.close());

lessonModal.addEventListener("click", (event) => {
  if (event.target === lessonModal) {
    lessonModal.close();
  }
});

document.querySelectorAll(".accordion button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".accordion-item");
    const content = item.querySelector(".accordion-content");
    const isOpen = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isOpen));
    content.hidden = isOpen;
    button.querySelector("span").textContent = isOpen ? "+" : "−";
  });
});

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const source = document.getElementById(button.dataset.copy);
    const originalText = button.textContent;

    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      button.textContent = "Скопировано";
    } catch {
      button.textContent = "Не удалось";
    }

    window.setTimeout(() => {
      button.textContent = originalText;
    }, 1800);
  });
});

const progressStorageKey = "vibecode-course-progress";
const lessonCheckboxes = [...document.querySelectorAll("[data-lesson-id]")]
  .map((checkbox) => checkbox);
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.getElementById("progress-track");

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(progressStorageKey));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveProgress(completedIds) {
  try {
    localStorage.setItem(progressStorageKey, JSON.stringify(completedIds));
  } catch {
    // The course remains usable even if browser storage is unavailable.
  }
}

function updateProgress() {
  const completedIds = lessonCheckboxes
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.dataset.lessonId);
  const total = lessonCheckboxes.length;
  const completed = completedIds.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${completed} из ${total} уроков`;
  progressTrack.setAttribute("aria-valuemax", String(total));
  progressTrack.setAttribute("aria-valuenow", String(completed));
  progressTrack.setAttribute("aria-valuetext", `${completed} из ${total} уроков выполнено`);

  lessonCheckboxes.forEach((checkbox) => {
    checkbox.closest(".lesson").classList.toggle("lesson-completed", checkbox.checked);
  });

  saveProgress(completedIds);
}

const savedProgress = readProgress();
lessonCheckboxes.forEach((checkbox) => {
  checkbox.checked = savedProgress.includes(checkbox.dataset.lessonId);
  checkbox.addEventListener("change", updateProgress);
});

updateProgress();
