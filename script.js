function openBook() {
  document.getElementById("book").classList.add("open");

  const music = document.getElementById("bgMusic");
  if (music && music.paused) {
    music.volume = 0.45;
    music.play().catch(() => {});
  }
}
