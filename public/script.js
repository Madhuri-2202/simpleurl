const form = document.getElementById("shorten-form");
const urlInput = document.getElementById("url-input");
const resultEl = document.getElementById("result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const longUrl = urlInput.value.trim();

  if (!longUrl) {
    showMessage("Please enter a valid URL.", true);
    return;
  }

  showMessage("Creating your short link...");

  try {
    const response = await fetch("/shorten", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url: longUrl }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to shorten the URL.");
    }

    resultEl.innerHTML = `
      <p>Short URL:</p>
      <a href="${data.shortUrl}" target="_blank" rel="noopener noreferrer">
        ${data.shortUrl}
      </a>
    `;
    urlInput.value = "";
  } catch (error) {
    showMessage(error.message, true);
  }
});

function showMessage(message, isError = false) {
  resultEl.innerHTML = `<p class="${isError ? "error" : ""}">${message}</p>`;
}
