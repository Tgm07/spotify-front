const BACKEND_URL = "https://your-backend.onrender.com";

function login() {
  window.location.href = BACKEND_URL + "/login";
}

async function analyze() {
  const file = document.getElementById("image").files[0];
  const formData = new FormData();
  formData.append("image", file);

  const moodRes = await fetch(BACKEND_URL + "/analyze", {
    method: "POST",
    body: formData
  });

  const { mood, token } = await moodRes.json();

  const songsRes = await fetch(
    `${BACKEND_URL}/recommend?mood=${mood}&token=${token}`
  );

  const songs = await songsRes.json();

  const ul = document.getElementById("songs");
  ul.innerHTML = "";
  songs.forEach(song => {
    ul.innerHTML += `<li>${song.name}</li>`;
  });
}
