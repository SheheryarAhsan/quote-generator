const quoteContainer = document.getElementById("quote-container");
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const copyBtn = document.getElementById("copy-button");
const newQuoteBtn = document.getElementById("new-quote-button");
const loader = document.getElementById("loader");

let quoteList = [];
let quote = "";

// Show Loading
function loading() {
    loader.hidden = false;
    quoteContainer.hidden = true;
}

// Hide Loading
function complete() {
    loader.hidden = true;
    quoteContainer.hidden = false;
}

// Selecting a new quote
function newQuote() {
    loading();
    // Picking a random quote from the array
    quote = quoteList[Math.floor(Math.random() * quoteList.length)];
    quoteText.innerText = quote.text;
    // Checking for author field
    if (!quote.author) {
        authorText.innerText = "Unknown";
    } else {
        authorText.innerText = quote.author;
    }
    // For longer quote length
    if (quote.text.length > 120) {
        quoteText.classList.add("long-quote");
    } else {
        quoteText.classList.remove("long-quote");
    }
    complete();
}

// Getting quotes from API
async function getAPIQuotes() {
    loading();
    const apiURL = "https://jacintodesign.github.io/quotes-api/data/quotes.json"
    try {
        const reponse = await fetch(apiURL);
        quoteList = await reponse.json();
        newQuote();
    } catch (error) {
        console.log(error);
    }
}

// Copying to clipboard
async function setClipboard() {
    try {
        const type = "text/plain";
        const clipboardItemData = {
            [type]: quote.text
        };
        const clipboardItem = new ClipboardItem(clipboardItemData);
        await navigator.clipboard.write([clipboardItem]);
        alert("Text Copied");
    } catch (error) {
        alert(error);
    }
};

// Event Listeners
copyBtn.addEventListener("click", () => setClipboard());
newQuoteBtn.addEventListener("click", newQuote);

// On load
getAPIQuotes();