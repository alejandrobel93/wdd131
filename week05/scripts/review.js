const currentYearElement = document.querySelector("#currentyear");
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}

const lastModifiedElement = document.getElementById("lastModified");
if (lastModifiedElement) {
    lastModifiedElement.textContent = `Last modification: ${document.lastModified}`;
}

const STORAGE_KEY = "wdd131-review-count";
const currentCount = Number(localStorage.getItem(STORAGE_KEY)) || 0;
const updatedCount = currentCount + 1;

localStorage.setItem(STORAGE_KEY, updatedCount);

const reviewCountElement = document.querySelector("#review-count");
if (reviewCountElement) {
    reviewCountElement.textContent = updatedCount;
}