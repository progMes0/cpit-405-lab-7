const ACCESS_KEY = "B-ZjaFnFx5lACNh6mkWtEESeG1BxuCd5YqHWV4SSulU";
const API_URL = "https://api.unsplash.com/search/photos";

const searchInput = document.getElementById("searchInput");
const xhrBtn = document.getElementById("xhrBtn");
const fetchPromiseBtn = document.getElementById("fetchPromiseBtn");
const fetchAsyncBtn = document.getElementById("fetchAsyncBtn");
const imageGrid = document.getElementById("imageGrid");
const statusMsg = document.getElementById("statusMsg");

function renderImages(results) {
  imageGrid.innerHTML = "";
  statusMsg.textContent = "";

  if (!results || results.length === 0) {
    statusMsg.textContent = "No images found.";
    return;
  }

  results.forEach((photo) => {
    const img = document.createElement("img");
    img.src = photo.urls.regular;
    img.alt = photo.alt_description || "Unsplash photo";
    imageGrid.appendChild(img);
  });
}

// 1. Search using XMLHttpRequest (XHR)
function searchWithXHR() {
  const query = searchInput.value.trim();
  if (!query) return;

  const xhr = new XMLHttpRequest();
  const url = `${API_URL}?query=${encodeURIComponent(query)}&per_page=8`;

  xhr.open("GET", url, true);
  xhr.setRequestHeader("Authorization", `Client-ID ${ACCESS_KEY}`);

  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      const data = JSON.parse(xhr.responseText);
      renderImages(data.results);
    } else {
      statusMsg.textContent = `XHR Error: ${xhr.status}`;
    }
  };

  xhr.onerror = function () {
    statusMsg.textContent = "Network error during XHR request.";
  };

  xhr.send();
}

// 2. Search using Fetch with Promises
function searchWithFetchPromises() {
  const query = searchInput.value.trim();
  if (!query) return;

  const url = `${API_URL}?query=${encodeURIComponent(query)}&per_page=8`;

  fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Client-ID ${ACCESS_KEY}`
    }
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      renderImages(data.results);
    })
    .catch((error) => {
      statusMsg.textContent = error.message;
    });
}

// 3. Search using Fetch with Async/Await
async function searchWithFetchAsync() {
  const query = searchInput.value.trim();
  if (!query) return;

  const url = `${API_URL}?query=${encodeURIComponent(query)}&per_page=8`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    renderImages(data.results);
  } catch (error) {
    statusMsg.textContent = error.message;
  }
}

// Mouse click events
xhrBtn.addEventListener("click", searchWithXHR);
fetchPromiseBtn.addEventListener("click", searchWithFetchPromises);
fetchAsyncBtn.addEventListener("click", searchWithFetchAsync);

// Keyboard Enter event
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchWithFetchAsync();
  }
});

// Load default Makkah photos on page open
window.addEventListener("DOMContentLoaded", searchWithFetchAsync);