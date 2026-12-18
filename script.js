const searchedTextPreview = document.getElementById("searchedText");
const userInput = document.getElementById("userInput");
const matchCount = document.getElementById("matchCount");
const replaceInput = document.getElementById("replaceInput");
const readBtn = document.getElementById("readBtn");
const replaceAllBtn = document.getElementById("replaceAllBtn");
const backdrop = document.getElementById("backdrop");
const trimCheckbox = document.getElementById("trimWhitespaces");
let searchText = "";

function getSelectedText() {
  const rawText = userInput.value.substring(
    userInput.selectionStart,
    userInput.selectionEnd,
  );

  return trimCheckbox.checked ? rawText.trim() : rawText;
}

function readInput() {
  const selectedText = getSelectedText();

  if (!selectedText) return;

  searchText = selectedText;
  searchedTextPreview.textContent = selectedText;
  matchCount.textContent = userInput.value.split(selectedText).length - 1;
  updateHighlight();
}

userInput.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key === "F2") {
    event.preventDefault();
    readInput();
  }
});

readBtn.addEventListener("click", readInput);

replaceAllBtn.addEventListener("click", () => {
  if (!searchText) return;

  const replacement = replaceInput.value;
  userInput.value = userInput.value.replaceAll(searchText, () => replacement);

  searchText = "";
  searchedTextPreview.textContent = "";
  matchCount.textContent = "0";
  replaceInput.value = "";

  updateHighlight();
});

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function updateHighlight() {
  const text = userInput.value;

  if (!searchText) {
    backdrop.innerHTML = escapeHtml(text) + "\n";
    return;
  }

  const parts = text.split(searchText).map(escapeHtml);
  backdrop.innerHTML =
    parts.join(`<mark>${escapeHtml(searchText)}</mark>`) + "\n";
}

userInput.addEventListener("scroll", () => {
  backdrop.scrollTop = userInput.scrollTop;
});

userInput.addEventListener("input", updateHighlight);

updateHighlight();
