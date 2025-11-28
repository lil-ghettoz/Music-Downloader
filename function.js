// Attach event listener
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.trim();
  if (query) {
    searchMusic(query);
  }
});

// Fetch from backend
async function searchMusic(query) {
  const resultsContainer = document.getElementById("results");
  resultsContainer.innerHTML = "<p>Searching...</p>";

  try {
    const response = await fetch(`http://localhost:3000/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error("Failed to fetch results");

    const data = await response.json();
    resultsContainer.innerHTML = "";

    if (data.items && data.items.length > 0) {
      data.items.forEach((item) => {
        const videoId = item.id.videoId;
        const title = item.snippet.title;
        const duration = "4:03"; // placeholder, duration requires extra API call
        const embedUrl = `https://www.youtube.com/embed/${videoId}`;

        // Create card
        const card = document.createElement("div");
        card.className = "result-card";

        card.innerHTML = `
          <h3>${title}</h3>
          <p>${duration}</p>
          <div class="buttons">
            <button onclick="downloadMusic('${videoId}', 'mp3')">MP3</button>
            <button onclick="downloadMusic('${videoId}', 'mp4')">MP4</button>
            <button onclick="stopVideo('${videoId}')">Stop</button>
          </div>
          <div class="video-player">
            <iframe 
              id="player-${videoId}"
              width="560" 
              height="315" 
              src="${embedUrl}" 
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowfullscreen>
            </iframe>
          </div>
        `;

        resultsContainer.appendChild(card);
      });
    } else {
      resultsContainer.innerHTML = "<p>No results found.</p>";
    }
  } catch (error) {
    console.error("Error fetching search results:", error);
    resultsContainer.innerHTML = "<p>Error: Unable to fetch results.</p>";
  }
}

// Download placeholders
function downloadMusic(videoId, format) {
  alert(`Downloading ${format.toUpperCase()} for Video ID: ${videoId}`);
}

// Stop function
function stopVideo(videoId) {
  const iframe = document.getElementById(`player-${videoId}`);
  if (iframe) {
    iframe.src = iframe.src; // reload iframe to stop playback
  }
}
