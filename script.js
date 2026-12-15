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
