const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".nav");
const menuButtonLabel = menuButton.querySelector(".sr-only");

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

const lessonDetails = {
  "lesson-1": {
    type: "Урок 1 · Основа",
    title: "Даём пустой странице имя",
    summary: "Стартовая страница уже открывается, но внутри неё пока пусто. Добавим только видимый заголовок и короткое описание — это первый небольшой шаг проекта.",
    example: "Я новичок и продолжаю проект «Мои книги». Добавь в index.html внутри пустого main заголовок «Мои книги» и короткое описание «Список книг, которые я читаю». Сохрани текущую структуру. Не добавляй книги, стили, кнопки или JavaScript. Объясни, что изменил.",
    steps: [
      "Откройте стартовую страницу проекта в браузере: сейчас она должна быть пустой.",
      "Попросите ИИ добавить в index.html только заголовок «Мои книги» и короткое описание.",
      "Сохраните предложенное изменение и обновите страницу в браузере.",
      "Убедитесь, что заголовок и описание появились, но книг и кнопок пока нет."
    ],
    result: "На странице видны заголовок «Мои книги» и короткое описание. Новых файлов и действий пока нет.",
    ifNot: "Проверьте, что файл называется именно index.html, а не index.html.txt. Попросите ИИ проверить только этот файл и объяснить найденную проблему.",
    files: ["index.html"],
    checklist: ["На пустой странице появился заголовок", "Добавлено короткое описание", "Существующий HTML-каркас сохранён", "Книг и действий пока нет"]
  },
  "lesson-2": {
    type: "Урок 2 · Содержимое",
    title: "Добавляем первые книги",
    summary: "Теперь наполним страницу содержимым. Попросите ИИ внести небольшое изменение в существующий index.html, а не создавать другой проект с нуля.",
    example: "Продолжи мой проект «Мои книги». Аккуратно обнови index.html: добавь заголовок страницы, короткое описание и три карточки книг с названием, автором и статусом чтения. Пока это только примерные записи без кнопок и JavaScript. Не удаляй существующий HTML-каркас. Объясни, что изменил.",
    steps: [
      "Попросите ИИ добавить в index.html заголовок, описание и три книги с названием, автором и статусом.",
      "Попросите сохранить текущую основу, не добавлять кнопки и объяснить изменения.",
      "Замените содержимое index.html обновлённым вариантом и сохраните файл.",
      "Обновите страницу в браузере: должны появиться все три записи."
    ],
    result: "На странице есть заголовок, описание и три книги. У каждой указаны название, автор и статус; кнопок пока нет.",
    ifNot: "Проверьте, что обновили именно index.html в папке проекта. Если исчез каркас, попросите ИИ восстановить его и добавить содержимое, не меняя остальное.",
    files: ["index.html"],
    checklist: ["Добавлен заголовок и короткое описание", "Видны три книги", "У каждой книги есть автор и статус", "Существующий каркас сохранён"]
  },
  "lesson-3": {
    type: "Урок 3 · Оформление",
    title: "Оформляем страницу и карточки",
    summary: "Добавим стили: читаемые цвета и отступы, карточки книг и удобное расположение на узком экране. HTML остаётся содержимым, а CSS отвечает за внешний вид.",
    example: "Продолжи «Мои книги». Оформи карточки и страницу через styles.css: спокойный фон, контрастный текст, аккуратные отступы. На широком экране карточки могут быть в несколько колонок, на телефоне — одна под другой без прокрутки вбок. Сохрани текущий HTML и не добавляй библиотеки.",
    steps: [
      "Попросите ИИ оформить существующую страницу в styles.css, не переписывая её содержимое.",
      "Сохраните стили в styles.css рядом с index.html и убедитесь, что в HTML есть ссылка на этот файл.",
      "Сохраните оба файла и обновите страницу.",
      "Проверьте вид страницы в широком окне, затем сузьте окно браузера."
    ],
    result: "Карточки различимы, текст читается, а на узком экране записи располагаются друг под другом без горизонтальной прокрутки.",
    ifNot: "Если стили не появились, проверьте, что styles.css лежит рядом с index.html и подключён под тем же именем. Попросите ИИ проверить эти два файла, не добавляя новую структуру.",
    files: ["index.html", "styles.css"],
    checklist: ["Стили подключены", "Текст контрастный и читаемый", "Карточки видны отдельно друг от друга", "На телефоне нет прокрутки вбок"]
  },
  "lesson-4": {
    type: "Урок 4 · Действие",
    title: "Добавляем книгу через форму",
    summary: "Сделаем первое действие: посетитель вводит название книги, нажимает кнопку и видит новую запись в списке. ИИ должен объяснить, как связаны поле формы и JavaScript.",
    example: "Продолжи «Мои книги». Добавь в index.html подписанное поле «Название книги» и кнопку «Добавить», а в script.js — обработчик, который добавляет введённую книгу в список без перезагрузки. Пустое название не добавляй. Обнови styles.css только если нужно. Не подключай сервер или внешние библиотеки. Укажи, что менять в каждом файле.",
    steps: [
      "Создайте script.js, если его ещё нет, и попросите ИИ добавить форму и обработчик.",
      "Проверьте, что index.html подключает script.js, и сохраните изменения в названных ИИ файлах.",
      "Обновите страницу, введите название тестовой книги и нажмите «Добавить».",
      "Попробуйте отправить пустое поле и убедитесь, что пустая запись не появилась."
    ],
    result: "Новая книга появляется в списке без перезагрузки страницы, а пустая форма не добавляет пустую запись.",
    ifNot: "Проверьте, что script.js подключён в index.html и файлы сохранены. Если в браузере есть ошибка, передайте ИИ её точный текст и назовите действие, после которого она появилась.",
    files: ["index.html", "styles.css", "script.js"],
    checklist: ["У поля есть подпись", "Кнопка добавляет введённую книгу", "Пустая запись не добавляется", "Нет перезагрузки страницы при добавлении"]
  },
  "lesson-5": {
    type: "Урок 5 · Сохранение",
    title: "Сохраняем список после закрытия",
    summary: "Сейчас новые книги исчезнут после обновления страницы. Добавим сохранение в браузере на этом устройстве, чтобы список оставался после перезапуска. Это локальное сохранение, не общий аккаунт и не сервер.",
    example: "Продолжи «Мои книги». Сохраняй список книг в localStorage браузера и загружай его при открытии страницы. Добавь каждой добавленной книге кнопку «Удалить». Сохрани существующие примеры и оформление. Объясни изменения в script.js и как проверить сохранение после обновления страницы. Не отправляй данные в интернет.",
    steps: [
      "Попросите ИИ сохранять и загружать список с помощью localStorage и добавить удаление записи.",
      "Проверьте, что script.js сохраняет обновление списка и index.html содержит область для кнопки удаления.",
      "Добавьте тестовую книгу, обновите страницу и убедитесь, что она осталась.",
      "Удалите тестовую запись, обновите страницу ещё раз и проверьте, что она не вернулась."
    ],
    result: "Добавленная книга переживает обновление страницы, а удалённая не появляется снова. Данные хранятся только в локальном браузере.",
    ifNot: "Убедитесь, что браузер разрешает локальное сохранение. Попросите ИИ проверить, что сохранение вызывается после добавления и удаления, и тестируйте по одному действию за раз.",
    files: ["script.js", "index.html", "styles.css"],
    checklist: ["Список загружается после обновления", "Новая книга сохраняется", "Удаление тоже сохраняется", "Понятно, что данные остаются только в этом браузере"]
  },
  "lesson-6": {
    type: "Урок 6 · Финал",
    title: "Проверяем готовый проект",
    summary: "Последний шаг — исправить мелочи, проверить работу с клавиатуры и пройти чек-лист. Мы не публикуем сайт автоматически: публикация — отдельное действие, для которого нужно выбрать настоящий сервис и следовать его инструкции.",
    example: "Проверь мой сайт «Мои книги» по файлам index.html, styles.css и script.js. Не переписывай проект и не добавляй новые функции. Составь список найденных проблем: доступность с клавиатуры, подписи полей, отображение на телефоне, добавление, удаление и сохранение книг. Для каждой проблемы предложи одно небольшое исправление и способ проверить его. Не публикуй сайт и не запрашивай пароли или секреты.",
    steps: [
      "Попросите ИИ проверить доступность с клавиатуры, подписи полей и работу на узком экране. Вносите только понятные вам изменения.",
      "Пройдите чек-лист перед публикацией в конце программы и проверьте сайт локально ещё раз.",
      "Если решите разместить сайт, сначала выберите реальный сервис и попросите отдельную пошаговую инструкцию для него.",
      "Не считайте сайт опубликованным, пока сами не разместите файлы и не проверите реальную ссылку."
    ],
    result: "Все функции проверены локально на широком и узком экранах, а чек-лист пройден. Сайт подготовлен к публикации, но не опубликован автоматически.",
    ifNot: "Если какой-то пункт не пройден, запишите, что ожидали и что произошло, и попросите ИИ исправить только эту проблему. Не публикуйте сайт, пока не проверите важные действия.",
    files: ["index.html", "styles.css", "script.js"],
    checklist: ["Можно пользоваться клавиатурой", "На телефоне нет прокрутки вбок", "Добавление, удаление и сохранение проверены", "Нет личных данных и секретов", "Публикация не заявлена без реального размещения"]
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

document.querySelectorAll("[data-lesson-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    const details = lessonDetails[button.dataset.lessonDetail];
    if (!details) return;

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

lessonModal.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    lessonModal.close();
  }
});

lessonModal.addEventListener("click", (event) => {
  if (event.target === lessonModal) {
    lessonModal.close();
  }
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

document.querySelectorAll(".accordion button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".accordion-item");
    const content = item.querySelector(".accordion-content");
    const isOpen = button.getAttribute("aria-expanded") === "true";
    const shouldOpen = !isOpen;

    button.setAttribute("aria-expanded", String(shouldOpen));
    content.classList.toggle("is-open", shouldOpen);
    content.inert = !shouldOpen;
    content.setAttribute("aria-hidden", String(!shouldOpen));
  });
});

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const source = document.getElementById(button.dataset.copy);
    const originalText = button.textContent;
    if (!source) {
      button.textContent = "Текст не найден";
      return;
    }

    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      button.textContent = "Скопировано";
    } catch {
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

    window.setTimeout(() => {
      button.textContent = originalText;
    }, 1800);
  });
});

const promptGoal = document.getElementById("prompt-goal");
const promptContext = document.getElementById("prompt-context");
const promptConstraints = document.getElementById("prompt-constraints");
const promptProject = document.getElementById("prompt-project");
const promptResult = document.getElementById("prompt-result");
const promptBuilderOutput = document.getElementById("prompt-builder-output");

function updatePromptBuilder() {
  const goal = promptGoal.value.trim() || "[опишите цель проекта]";
  const context = promptContext.value.trim() || "[добавьте контекст]";
  const constraints = promptConstraints.value.trim() || "[укажите ограничения]";
  promptBuilderOutput.textContent = [
    `Я работаю над проектом: ${promptProject.value}.`,
    `Контекст: ${context}.`,
    `Моя цель: ${goal}.`,
    `Ограничения: ${constraints}`,
    `Формат ответа: ${promptResult.value}`
  ].join("\n\n");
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

function updateCourseStageProgress() {
  courseStageLinks.forEach((link) => {
    const stage = courseStageProgressSelectors[link.dataset.routeStage];
    const selectors = stage?.selectors || [];
    const items = selectors.flatMap((selector) => [...document.querySelectorAll(selector)]);
    const completed = items.filter((item) => item.checked).length;
    const isComplete = items.length > 0 && completed === items.length;
    const progress = link.querySelector("[data-route-progress]");
    const marker = link.querySelector(".route-marker");
    const title = link.querySelector(".route-copy strong").textContent.trim();
    const goalElement = link.querySelector(".route-copy small");
    const goal = goalElement?.textContent.trim();

    const progressLabel = `${completed} из ${items.length} ${stage.unit}`;
    progress.textContent = progressLabel;
    progress.setAttribute("aria-label", `Отмечено ${progressLabel}`);
    marker.textContent = isComplete ? "✓" : link.dataset.routeStage;
    link.classList.toggle("route-stage-complete", isComplete);
    link.setAttribute(
      "aria-label",
      `${title}.${goal ? ` ${goal}.` : ""} Отмечено ${progressLabel}.${isComplete ? " Этап завершён." : ""}`
    );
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
      .find((checkbox) => {
        if (!checkbox) return false;
        const relatedTask = taskCheckboxes.find((task) => task.dataset.taskId === checkbox.dataset.lessonId);
        return !checkbox.checked || Boolean(relatedTask && !relatedTask.checked);
      });

    if (nextLesson) {
      const lessonId = nextLesson.dataset.lessonId;
      const relatedTask = taskCheckboxes.find((task) => task.dataset.taskId === lessonId);
      const taskIncomplete = nextLesson.checked && relatedTask && !relatedTask.checked;
      setStageNext(
        stageNumber,
        `#${lessonId}`,
        taskIncomplete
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
    setStageNext(5, "#practice-lab", "Курс завершён · повторить итоговую проверку");
  }

  document.querySelectorAll("[data-stage-progress]").forEach((progress) => {
    const stage = courseStageProgressSelectors[progress.dataset.stageProgress];
    const selectors = stage?.selectors || [];
    const items = selectors.flatMap((selector) => [...document.querySelectorAll(selector)]);
    const completed = items.filter((item) => item.checked).length;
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
  "foundation-1": "Урок 1 · Что такое ИИ",
  "foundation-2": "Урок 2 · Как составить хороший запрос",
  "foundation-3": "Урок 3 · Как улучшать запрос",
  "foundation-4": "Урок 4 · Как проверять ответ ИИ",
  "foundation-5": "Урок 5 · ИИ для учёбы и повседневных дел",
  "foundation-6": "Урок 6 · Безопасное использование ИИ",
  "lesson-1": "Урок 1 · Даём пустой странице имя",
  "lesson-2": "Урок 2 · Добавляем первые книги",
  "lesson-3": "Урок 3 · Оформляем страницу и карточки",
  "lesson-4": "Урок 4 · Добавляем книгу через форму",
  "lesson-5": "Урок 5 · Сохраняем список после закрытия",
  "lesson-6": "Урок 6 · Проверяем готовый проект"
};

function getFirstIncompleteLesson() {
  return lessonCheckboxes.find((checkbox) => {
    const relatedTask = taskCheckboxes.find((task) => task.dataset.taskId === checkbox.dataset.lessonId);
    return !checkbox.checked || Boolean(relatedTask && !relatedTask.checked);
  });
}

function updateProjectContinueLink(title, href) {
  if (!projectContinueLink) return;
  projectContinueLink.href = href;
  projectContinueLink.textContent = `Перейти: ${title}`;
}

function updateContinueLink() {
  if (!continueTitleText || !continueLink) return;

  const firstIncomplete = getFirstIncompleteLesson();

  if (firstIncomplete) {
    const lessonId = firstIncomplete.dataset.lessonId;
    const relatedTask = taskCheckboxes.find((task) => task.dataset.taskId === lessonId);
    continueTitleText.textContent = firstIncomplete.checked && relatedTask
      ? `Задание: ${lessonNames[lessonId].replace(/^Урок \d+ · /, "")}`
      : lessonNames[lessonId];
    continueLink.href = `#${lessonId}`;
    updateProjectContinueLink(continueTitleText.textContent, continueLink.href);
    return;
  }

  const nextChecklistItem = [...document.querySelectorAll("[data-publish-checklist-item]")]
    .find((checkbox) => !checkbox.checked);
  const nextPracticeTask = taskCheckboxes.find((checkbox) =>
    ["practice-improve", "practice-check"].includes(checkbox.dataset.taskId) && !checkbox.checked
  );

  if (nextChecklistItem) {
    continueTitleText.textContent = "Этап 4 · Пройдите чек-лист проекта";
    continueLink.href = "#publish-checklist-title";
    updateProjectContinueLink("пройти чек-лист проекта", continueLink.href);
  } else if (nextPracticeTask) {
    continueTitleText.textContent = "Этап 5 · Итоговая проверка и повторение";
    continueLink.href = "#practice-lab";
    updateProjectContinueLink("повторить итоговые упражнения", continueLink.href);
  } else {
    continueTitleText.textContent = "Курс завершён · материалы доступны для повторения";
    continueLink.href = "#practice-lab";
    updateProjectContinueLink("повторить материалы курса", continueLink.href);
  }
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

function saveProgress(completedIds) {
  try {
    localStorage.setItem(progressStorageKey, JSON.stringify(completedIds));
    return true;
  } catch {
    progressStorageNote.textContent = "Браузер не разрешил сохранить прогресс. Отметки пропадут после закрытия или обновления страницы.";
    return false;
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

function saveTaskProgress(completedIds) {
  try {
    localStorage.setItem(taskStorageKey, JSON.stringify(completedIds));
    return true;
  } catch {
    progressStorageNote.textContent = "Браузер не разрешил сохранить прогресс. Отметки пропадут после закрытия или обновления страницы.";
    return false;
  }
}

function updateProgress() {
  const completedIds = lessonCheckboxes
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.dataset.lessonId);
  const total = lessonCheckboxes.length;
  const completed = completedIds.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const completedTasks = taskCheckboxes
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.dataset.taskId);
  const taskTotal = taskCheckboxes.length;

  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${completed} из ${total} уроков`;
  taskProgressText.textContent = `Практические задания и шаги: ${completedTasks.length} из ${taskTotal} выполнено.`;
  progressTrack.setAttribute("aria-valuemax", String(total));
  progressTrack.setAttribute("aria-valuenow", String(completed));
  progressTrack.setAttribute("aria-valuetext", `${completed} из ${total} уроков выполнено`);

  const firstIncomplete = getFirstIncompleteLesson();
  lessonCheckboxes.forEach((checkbox) => {
    const lesson = checkbox.closest(".lesson");
    lesson.classList.toggle("lesson-completed", checkbox.checked);
    lesson.classList.toggle("lesson-current", checkbox === firstIncomplete);
  });

  const lessonSaved = saveProgress(completedIds);
  const tasksSaved = saveTaskProgress(completedTasks);
  if (lessonSaved && tasksSaved) {
    progressStorageNote.textContent = "Прогресс хранится только в этом браузере и может пропасть при очистке его данных.";
  }
  updateContinueLink();
  updateCourseStageProgress();
}

const savedProgress = readProgress();
lessonCheckboxes.forEach((checkbox) => {
  checkbox.checked = savedProgress.includes(checkbox.dataset.lessonId);
  checkbox.addEventListener("change", updateProgress);
});

const savedTasks = readTaskProgress();
taskCheckboxes.forEach((checkbox) => {
  checkbox.checked = savedTasks.includes(checkbox.dataset.taskId);
  checkbox.addEventListener("change", updateProgress);
});

updateProgress();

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
let quizMistakes = new Set();
let repeatMistakesOnly = false;
let quizStorageError = false;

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
  if (quizMistakes.size === 0) repeatMistakesOnly = false;
  const quizCards = [...document.querySelectorAll(".quiz-card[data-quiz-id]")];
  quizCards.forEach((card) => {
    card.hidden = repeatMistakesOnly && !quizMistakes.has(card.dataset.quizId);
  });
  quizRepeatButton.disabled = quizMistakes.size === 0;
  quizRepeatButton.setAttribute("aria-pressed", String(repeatMistakesOnly));
  quizRepeatButton.textContent = repeatMistakesOnly ? "Показать все вопросы" : "Повторить вопросы с ошибками";
  if (quizStorageError) {
    quizRepeatStatus.textContent = "Не удалось сохранить ошибки для следующего посещения. Повтор на этой странице доступен.";
  } else if (quizMistakes.size === 0) {
    quizRepeatStatus.textContent = "Ошибок для повтора пока нет. Если ответить неверно, вопрос появится здесь.";
  } else if (repeatMistakesOnly) {
    quizRepeatStatus.textContent = `Для повтора показано вопросов: ${quizMistakes.size}.`;
  } else {
    quizRepeatStatus.textContent = `Сохранено вопросов для повтора: ${quizMistakes.size}.`;
  }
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
      const correctOption = button.closest(".quiz-card")
        ?.querySelector(`input[name="${quizId}"][value="${correctQuizAnswers[quizId]}"]`);
      const correctAnswerText = correctOption?.closest("label")?.textContent.trim();
      feedback.textContent = correctAnswerText
        ? `Не совсем. Правильный ответ: ${correctAnswerText} Выберите его и проверьте ещё раз.`
        : "Не совсем. Выберите другой вариант и проверьте ещё раз.";
      explanation.hidden = false;
    }
    saveQuizMistakes();
    updateQuizRepeat();
  });
});

quizRepeatButton.addEventListener("click", () => {
  if (quizMistakes.size === 0) return;
  repeatMistakesOnly = !repeatMistakesOnly;
  updateQuizRepeat();
  if (repeatMistakesOnly) {
    document.querySelector(".quiz-card[data-quiz-id]:not([hidden])")?.scrollIntoView({ block: "center" });
  }
});

updateQuizRepeat();

const glossarySearch = document.getElementById("glossary-search");
const glossaryTerms = [...document.querySelectorAll("[data-glossary-term]")];
const glossaryCount = document.getElementById("glossary-count");
const glossaryEmpty = document.getElementById("glossary-empty");

glossarySearch.addEventListener("input", () => {
  const query = glossarySearch.value.trim().toLocaleLowerCase("ru");
  let visibleCount = 0;
  glossaryTerms.forEach((term) => {
    const matches = term.textContent.toLocaleLowerCase("ru").includes(query);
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

function savePublishChecklist(completedIds) {
  try {
    localStorage.setItem(publishChecklistStorageKey, JSON.stringify(completedIds));
  } catch {
    // The checklist remains usable if browser storage is unavailable.
  }
}

function updatePublishChecklist() {
  const completedIds = publishChecklistItems
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.dataset.publishChecklistItem);
  const total = publishChecklistItems.length;
  const completed = completedIds.length;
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

  savePublishChecklist(completedIds);
  updateContinueLink();
  updateCourseStageProgress();
}

const savedPublishChecklist = readPublishChecklist();
publishChecklistItems.forEach((checkbox) => {
  checkbox.checked = savedPublishChecklist.includes(checkbox.dataset.publishChecklistItem);
  checkbox.addEventListener("change", updatePublishChecklist);
});

updatePublishChecklist();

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

nextTipButton.addEventListener("click", () => {
  currentTipIndex = (currentTipIndex + 1) % beginnerTips.length;
  beginnerTipText.textContent = beginnerTips[currentTipIndex];
});

const demoStages = [...document.querySelectorAll("[data-demo-stage]")]
  .map((stage) => stage);
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let demoIndex = 0;
let demoTimer = null;

function showDemoStage(index) {
  demoStages.forEach((stage, stageIndex) => {
    stage.classList.toggle("is-active", stageIndex === index);
  });
}

function startDemo() {
  if (reduceMotionQuery.matches || demoStages.length === 0) {
    showDemoStage(0);
    return;
  }
  showDemoStage(demoIndex);
  demoTimer = window.setInterval(() => {
    demoIndex = (demoIndex + 1) % demoStages.length;
    showDemoStage(demoIndex);
  }, 2600);
}

function stopDemo() {
  if (demoTimer !== null) {
    window.clearInterval(demoTimer);
    demoTimer = null;
  }
}

reduceMotionQuery.addEventListener?.("change", () => {
  stopDemo();
  startDemo();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopDemo();
  } else {
    startDemo();
  }
});

startDemo();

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

function setCurrentCourseStage(activeLink) {
  courseStageLinks.forEach((link) => {
    if (link === activeLink) {
      link.setAttribute("aria-current", "step");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateCurrentCourseStage() {
  if (courseStageLinks.length === 0) return;

  const activationLine = window.innerHeight * 0.5;
  let currentStage = courseStageLinks[0];

  for (const link of courseStageLinks) {
    const target = document.getElementById(link.hash.slice(1));
    if (!target || target.getBoundingClientRect().top > activationLine) break;
    currentStage = link;
  }

  setCurrentCourseStage(currentStage);
}

courseStageLinks.forEach((link) => {
  link.addEventListener("click", () => setCurrentCourseStage(link));
});

let courseUpdateScheduled = false;
window.addEventListener("scroll", () => {
  if (courseUpdateScheduled) return;
  courseUpdateScheduled = true;
  window.requestAnimationFrame(() => {
    courseUpdateScheduled = false;
    updateCurrentCourseStage();
  });
}, { passive: true });

window.addEventListener("resize", () => {
  updateCurrentCourseStage();
  updateCourseSidenavPosition();
});
updateCourseSidenavPosition();
updateCurrentCourseStage();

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
