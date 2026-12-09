const searchedTextPreview = document.getElementById("searchedText");
const userInput = document.getElementById("userInput");
const matchCount = document.getElementById("matchCount");
const replaceInput = document.getElementById("replaceInput");
const replaceAllBtn = document.getElementById("replaceAllBtn");
let searchText = "";

userInput.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key === "F2") {
    event.preventDefault();

    const selectedText = userInput.value
      .substring(userInput.selectionStart, userInput.selectionEnd)
      .trim();

    if (!selectedText) return;

    searchText = selectedText;
    searchedTextPreview.textContent = selectedText;
    matchCount.textContent = userInput.value.split(selectedText).length - 1;
  }
});

replaceAllBtn.addEventListener("click", () => {
  if (!searchText) return;

  const replacement = replaceInput.value;
  userInput.value = userInput.value.replaceAll(searchText, () => replacement);

  searchText = "";
  searchedTextPreview.textContent = "";
  matchCount.textContent = "0";
  replaceInput.value = "";
});
