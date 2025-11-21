fetch("http://192.168.1.93:3000/songs")
  .then(response => response.json())
  .then(songs => {
    const playlist = document.getElementById("playlist");
    const audio = document.createElement("audio");
    audio.controls = true;
    document.body.appendChild(audio);

    let currentIndex = 0;

    songs.forEach((song, index) => {
      const li = document.createElement("li");
      li.textContent = song.replace(/\.[^/.]+$/, "").replace(/_/g, " ").trim();
      li.style.cursor = "pointer";

      li.addEventListener("click", () => {
        currentIndex = index;
        audio.src = `http://192.168.1.93:3000/music/${encodeURIComponent(song)}`;
        audio.play();
      });

      playlist.appendChild(li);
    });

    audio.addEventListener("ended", () => {
      currentIndex = (currentIndex + 1) % songs.length;
      audio.src = `http://192.168.1.93:3000/music/${encodeURIComponent(songs[currentIndex])}`;
      audio.play();
    });
  })
  .catch(err => console.error("Error loading songs:", err));
  const audio = document.createElement("audio");
audio.controls = true;
document.body.appendChild(audio);
