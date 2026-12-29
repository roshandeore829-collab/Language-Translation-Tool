

const textInput = document.getElementById("textInput");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const translateBtn = document.getElementById("translateBtn");
const translatedText = document.getElementById("translatedText");
const copyBtn = document.getElementById("copyBtn");
const listenBtn = document.getElementById("listenBtn");
const clearBtn = document.getElementById("clearBtn");
const swapBtn = document.getElementById("swapBtn");
const charCount = document.getElementById("charCount");

translateBtn.addEventListener("click", async () => {
    const text = textInput.value.trim();

    if (!text) {
        alert("Please enter some text first!");
        return;
    }

    translateBtn.disabled = true;
    translateBtn.textContent = "Translating...";

    try {
        const response = await fetch(
            `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang.value}|${targetLang.value}`
        );

        if (!response.ok) throw new Error("Translation service unavailable");

        const data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails || "Translation failed");
        }

        translatedText.textContent =
            data.responseData.translatedText;

    } catch (error) {
        translatedText.textContent = "Translation failed. Please try again.";
        console.error(error);
    } finally {
        translateBtn.disabled = false;
        translateBtn.textContent = "Translate";
    }
});

copyBtn.addEventListener("click", async () => {
    const result = translatedText.textContent;

    if (!result || result.includes("Translation failed")) return;

    try {
        await navigator.clipboard.writeText(result);
        alert("Translation copied!");
    } catch {
        alert("Unable to copy. Please select and copy the text.");
    }
});

listenBtn.addEventListener("click", () => {
    const result = translatedText.textContent;

    if (!result) return;

    const speech = new SpeechSynthesisUtterance(result);
    speech.lang = targetLang.value;
    window.speechSynthesis.speak(speech);
});

clearBtn.addEventListener("click", () => {
    textInput.value = "";
    translatedText.textContent = "";
    charCount.textContent = "0";
});

swapBtn.addEventListener("click", () => {
    const temp = sourceLang.value;
    sourceLang.value = targetLang.value;
    targetLang.value = temp;
});

textInput.addEventListener("input", () => {
    charCount.textContent = textInput.value.length;
});
