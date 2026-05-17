document.addEventListener("DOMContentLoaded", () => {
  loadHomePage();
  setupTrackSearch();
});

// HOME PAGE
function loadHomePage() {
  const trendingContainer = document.querySelector("#trending-swiper");
  const chartCanvas = document.querySelector("#tracksChart");

  if (!trendingContainer) {
    return;
  }

  trendingContainer.innerHTML = "<p>Loading tracks...</p>";

  fetch("/api/trending")
    .then((response) => response.json())
    .then((data) => {
      console.log("API DATA:", data);

      const tracksArray = Array.isArray(data)
        ? data
        : data.tracks || data.posts || data.data || data.results || [];

      if (tracksArray.length === 0) {
        trendingContainer.innerHTML = "<p>No tracks found from API.</p>";
        return;
      }

      const formattedTracks = tracksArray.slice(0, 6).map((track) => ({
        name: track.name || track.title || "Unknown Track",
        username: track.uNm || track.username || "Unknown User",
        image:
          track.img ||
          track.image ||
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500",
        source: track.eId || track.source || "OpenWhyd",
        plays: track.nbP || track.nbR || 0
      }));

      renderTrendingTracks(formattedTracks);

      if (chartCanvas) {
        renderChart(formattedTracks);
      }
    })
    .catch((error) => {
      console.error("Error loading trending tracks:", error);
      trendingContainer.innerHTML = "<p>Could not load tracks.</p>";
    });
}

function renderTrendingTracks(tracks) {
  const container = document.querySelector("#trending-swiper");

  container.innerHTML = "";

  tracks.forEach((track) => {
    const card = document.createElement("div");
    card.classList.add("track-card");

    card.innerHTML = `
      <img src="${track.image}" alt="${track.name}">
      <div class="track-card-content">
        <h3>${track.name}</h3>
        <p><strong>Posted by:</strong> ${track.username}</p>
        <p><strong>Source:</strong> ${track.source}</p>
      </div>
    `;

    container.appendChild(card);
  });
}

function renderChart(tracks) {
  const ctx = document.querySelector("#tracksChart");

  if (!ctx) {
    return;
  }

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: tracks.map((track) => track.name),
      datasets: [
        {
          label: "Plays/Reposts",
          data: tracks.map((track) => track.plays)
        }
      ]
    }
  });
}

// TRACKS PAGE
function setupTrackSearch() {
  const searchButton = document.querySelector("#search-btn");

  if (!searchButton) {
    return;
  }

  searchButton.addEventListener("click", () => {
    const usernameInput = document.querySelector("#username-input");
    const username = usernameInput.value.trim();

    if (username === "") {
      alert("Please enter a username.");
      return;
    }

    fetch("/api/trending")
      .then((response) => response.json())
      .then((data) => {
        const tracksArray = Array.isArray(data)
          ? data
          : data.tracks || data.posts || data.data || data.results || [];

        const formattedTracks = tracksArray.slice(0, 9).map((track) => ({
          name: track.name || track.title || "Unknown Track",
          username: track.uNm || username,
          image:
            track.img ||
            track.image ||
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500",
          source: track.eId || track.source || "OpenWhyd",
          plays: track.nbP || track.nbR || 0
        }));

        renderTrackCards(formattedTracks);
      });
  });

  renderSavedTracks();
}

function renderTrackCards(tracks) {
  const tracksGrid = document.querySelector("#tracks-grid");

  if (!tracksGrid) {
    return;
  }

  tracksGrid.innerHTML = "";

  tracks.forEach((track) => {
    const card = document.createElement("div");
    card.classList.add("track-card");

    card.innerHTML = `
      <img src="${track.image}" alt="${track.name}">
      <div class="track-card-content">
        <h3>${track.name}</h3>
        <p><strong>User:</strong> ${track.username}</p>
        <p><strong>Source:</strong> ${track.source}</p>
        <button onclick='saveTrack(${JSON.stringify(track)})'>
          Save Track
        </button>
      </div>
    `;

    tracksGrid.appendChild(card);
  });
}

// POST: saves to Supabase through backend
function saveTrack(track) {
  fetch("/api/saved-tracks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(track)
  })
    .then((response) => response.json())
    .then((data) => {
  console.log("Saved response:", data);
  renderSavedTracks();

  Swal.fire({
    title: "Saved!",
    text: "Track added successfully",
    icon: "success"
  });
})
    .catch((error) => {
      console.error("Error saving track:", error);
    });
}

// GET: loads saved tracks from Supabase through backend
function renderSavedTracks() {
  const savedTracksContainer = document.querySelector("#saved-tracks");

  if (!savedTracksContainer) {
    return;
  }

  fetch("/api/saved-tracks")
    .then((response) => response.json())
    .then((savedTracks) => {
      savedTracksContainer.innerHTML = "";

      savedTracks.forEach((track) => {
        const card = document.createElement("div");
        card.classList.add("track-card");

        card.innerHTML = `
          <img src="${track.image}" alt="${track.name}">
          <div class="track-card-content">
            <h3>${track.name}</h3>
            <p><strong>User:</strong> ${track.username}</p>
            <p><strong>Source:</strong> ${track.source}</p>
          </div>
        `;

        savedTracksContainer.appendChild(card);
      });
    });
}