

type Theme = "dark" | "light";

const copyFeedbackTimers = new WeakMap<HTMLButtonElement, number>();

function initializeThemeToggle(): void {
  const themeButton = document.getElementById("theme");
  if (!(themeButton instanceof HTMLButtonElement)) return;

  themeButton.addEventListener("click", toggleTheme);
}

function toggleTheme(): void {
  const root = document.documentElement;
  const theme: Theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;

  try {
    localStorage.setItem("theme", theme);
  } catch (error) {
    console.warn("Unable to save the selected theme:", error);
  }
}

function initializeNavigation(): void {
  const menuButton = document.getElementById("menu");
  const navigation = document.getElementById("nav");
  if (
    !(menuButton instanceof HTMLButtonElement) ||
    !(navigation instanceof HTMLElement)
  ) {
    return;
  }

  menuButton.addEventListener("click", toggleNavigation);

  for (const link of navigation.querySelectorAll<HTMLAnchorElement>(
    ".nav-links a",
  )) {
    link.addEventListener("click", closeNavigation);
  }
}

function toggleNavigation(): void {
  const navigation = document.getElementById("nav");
  if (navigation instanceof HTMLElement) {
    navigation.classList.toggle("is-open");
  }
}

function closeNavigation(): void {
  const navigation = document.getElementById("nav");
  if (navigation instanceof HTMLElement) {
    navigation.classList.remove("is-open");
  }
}

function initializeArchitectureCarousel(): void {
  const nextButton = document.getElementById("next");
  const track = document.getElementById("track");
  if (
    !(nextButton instanceof HTMLButtonElement) ||
    !(track instanceof HTMLElement)
  ) {
    return;
  }

  nextButton.addEventListener("click", scrollArchitectureCarousel);
}

function scrollArchitectureCarousel(): void {
  const track = document.getElementById("track");
  if (!(track instanceof HTMLElement)) return;

  const hasReachedEnd =
    track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  track.scrollBy({
    left: hasReachedEnd ? -track.scrollWidth : track.clientWidth * 0.8,
    behavior: "smooth",
  });
}

function initializeCategoryCarousel(): void {
  const categoryTrack = document.getElementById("cat");
  if (categoryTrack instanceof HTMLElement && window.innerWidth > 900) {
    // Keep desktop cards peeking in from both edges, as in the section design.
    categoryTrack.scrollLeft = 356;
  }
}

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.warn("Clipboard API failed; trying the fallback:", error);
    }
  }

  return copyTextWithFallback(text);
}

function copyTextWithFallback(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.cssText = "position:fixed;top:0;opacity:0";
  document.body.appendChild(textarea);

  try {
    textarea.select();
    return document.execCommand("copy");
  } catch (error) {
    console.warn("Fallback clipboard copy failed:", error);
    return false;
  } finally {
    textarea.remove();
  }
}

function selectCommandText(button: HTMLButtonElement): void {
  const command = button.closest(".command-box")?.querySelector("code");
  if (!command) {
    console.warn("Unable to select command text because no command was found.");
    return;
  }

  const selection = window.getSelection();
  if (!selection) {
    console.warn("Unable to select command text because selection is unavailable.");
    return;
  }

  const range = document.createRange();
  range.selectNodeContents(command);
  selection.removeAllRanges();
  selection.addRange(range);
}

function announceCopyResult(message: string): void {
  const liveRegion = document.getElementById("live");
  if (!(liveRegion instanceof HTMLElement)) return;

  liveRegion.textContent = "";
  window.setTimeout(() => {
    liveRegion.textContent = message;
  }, 50);
}

async function handleCopy(
  button: HTMLButtonElement,
  text: string,
): Promise<void> {
  const copySucceeded = await copyText(text);
  const message = copySucceeded
    ? "Copied!"
    : "Copy failed. Press Ctrl/\u2318 + C";

  if (!copySucceeded) {
    selectCommandText(button);
  }

  button.dataset.msg = message;
  button.classList.toggle("is-copied", copySucceeded);
  button.classList.toggle("is-error", !copySucceeded);
  announceCopyResult(message);

  const previousTimer = copyFeedbackTimers.get(button);
  if (previousTimer !== undefined) {
    window.clearTimeout(previousTimer);
  }

  const feedbackDuration = copySucceeded ? 1400 : 4000;
  const feedbackTimer = window.setTimeout(() => {
    button.classList.remove("is-copied", "is-error");
    copyFeedbackTimers.delete(button);
  }, feedbackDuration);
  copyFeedbackTimers.set(button, feedbackTimer);
}

function initializeClipboard(): void {
  for (const element of document.querySelectorAll("[data-copy]")) {
    if (!(element instanceof HTMLButtonElement)) continue;

    element.addEventListener("click", handleCopyButtonClick);
  }
}

function handleCopyButtonClick(event: MouseEvent): void {
  const button = event.currentTarget;
  if (!(button instanceof HTMLButtonElement)) return;

  const text = button.dataset.copy;
  if (text === undefined) {
    console.warn("Copy button is missing its data-copy text.");
    return;
  }

  void handleCopy(button, text);
}

initializeThemeToggle();
initializeNavigation();
initializeArchitectureCarousel();
initializeCategoryCarousel();
initializeClipboard();
