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
    summary: "Вайбкодинг — это не готовый ответ ИИ и не полная автоматизация. Вы формулируете задачу, получаете вариант решения, запускаете проект и проверяете конкретный результат. Термин «терминал» обозначает окно для команд: через него можно запустить локальный сервер или установить инструменты.",
    example: "Объясни этот файл простыми словами. Покажи, какие строки отвечают за заголовок, стили и кнопку. Не меняй код.",
    checklist: ["Понимаю цель вайбкодинга", "Знаю, где находится терминал", "Могу попросить ИИ объяснить код", "Проверяю ответ ИИ, а не просто копирую"]
  },
  "lesson-2": {
    type: "Урок 2 · Запросы",
    title: "Как правильно описывать задачу ИИ",
    summary: "Сильный запрос состоит из цели, контекста, ограничений и критерия проверки. Опишите также формат ответа: код целиком, пошаговая инструкция или краткое объяснение. Не добавляйте лишние библиотеки, если не нужны.",
    example: "Создай одностраничный сайт-визитку для фотографа на чистом HTML и CSS. Нужны шапка, текст о профессиональных услугах и три карточки портфолио. На телефоне карточки идут по одной. Не используй библиотеки.",
    checklist: ["Указана цель страницы", "Описаны нужные элементы", "Есть ограничения по технологиям", "Описано поведение на мобильном", "Есть способ проверить результат"]
  },
  "lesson-3": {
    type: "Урок 3 · Создание",
    title: "Как создать простой сайт",
    summary: "Начинайте с HTML-скелета: заголовок, текст, поля и кнопки. Затем подключите CSS для внешнего вида. JavaScript нужен только там, где требуется действие: клик, отправка формы или изменение элемента.",
    example: "Создай index.html для простой страницы «Мои цели». Добавь заголовок, поле ввода, кнопку и пустой список. Затем дай отдельные инструкции для CSS и объясни, как подключить styles.css.",
    checklist: ["Создан файл index.html", "Элементы имеют понятные подписи", "CSS подключён к странице", "Страница открывается без ошибок", "Важная информация читается на экране"]
  },
  "lesson-4": {
    type: "Урок 4 · Запуск",
    title: "Как запускать проект и смотреть результат",
    summary: "Для статичного HTML достаточно открыть index.html в браузере. При использовании сервера следуйте точной команде ИИ и используйте указанный адрес. Проверяйте проект после запуска не только на одном размере экрана.",
    example: "Мой проект состоит из index.html, styles.css и script.js. Дай короткую инструкцию, как открыть его через локальный сервер в VS Code на Windows, и назови адрес для проверки.",
    checklist: ["Все файлы сохранены", "index.html открывается", "Стили и скрипты загружаются", "Проверено широкое окно", "Проверено узкое окно"]
  },
  "lesson-5": {
    type: "Урок 5 · Проверка",
    title: "Как находить и исправлять ошибки",
    summary: "Начните с точного описания действия, места ошибки и текста из консоли. Исправляйте одно предположение за раз, сохраняйте файл и повторяйте то же действие. Так проще понять, помогло ли изменение.",
    example: "При нажатии на кнопку в консоли появляется ReferenceError: submitButton is not defined. Вот HTML и JavaScript этого блока. Объясни причину простыми словами и предложи одно минимальное исправление.",
    checklist: ["Скопирован полный текст ошибки", "Указано, какое действие вызвало сбой", "Прикреплены нужные файлы", "Изменено только одно место", "Ошибка проверена повторно"]
  },
  "lesson-6": {
    type: "Урок 6 · Финал",
    title: "Как улучшать проект и публиковать его",
    summary: "Разбивайте финальную доработку на небольшие изменения: адаптация, контраст, доступность и чистка тестового текста. Перед публикацией проверьте основные сценарии и удалите секретные данные, API-ключи и личные сведения.",
    example: "Проверь эту страницу перед публикацией: улучшите контраст и фокус клавиатуры, сохрани внешний вид и не меняй тексты. Затем составь короткий чек-лист ручной проверки.",
    checklist: ["Проект проверен на телефоне", "Видимый фокус есть у кнопок", "Нет тестовых надписей", "Секреты удалены", "Основные действия работают", "Проект готов к публикации"]
  }
};

const lessonModal = document.getElementById("lesson-modal");
const lessonModalClose = lessonModal.querySelector(".lesson-modal-close");
const lessonModalType = document.getElementById("lesson-modal-type");
const lessonModalTitle = document.getElementById("lesson-modal-title");
const lessonModalSummary = document.getElementById("lesson-modal-summary");
const lessonModalExample = document.getElementById("lesson-modal-example");
const lessonModalChecklist = document.getElementById("lesson-modal-checklist");

document.querySelectorAll("[data-lesson-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    const details = lessonDetails[button.dataset.lessonDetail];
    if (!details) return;

    lessonModalType.textContent = details.type;
    lessonModalTitle.textContent = details.title;
    lessonModalSummary.textContent = details.summary;
    lessonModalExample.textContent = details.example;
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
