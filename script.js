let progress = 0;
let interval = null;

function startDownload() {
  if (interval) return;

  document.getElementById("status").innerText = "Downloading...";

  interval = setInterval(() => {
    if (progress >= 100) {
      clearInterval(interval);
      interval = null;
      document.getElementById("status").innerText = "Download Complete ✔";
      return;
    }

    progress += Math.random() * 5;
    progress = Math.min(progress, 100);

    document.getElementById("progress").style.width = progress + "%";
    document.getElementById("percentage").innerText =
      Math.floor(progress) + "%";
  }, 300);
}

function pauseDownload() {
  clearInterval(interval);
  interval = null;
  document.getElementById("status").innerText = "Paused";
}

function resetDownload() {
  clearInterval(interval);
  interval = null;
  progress = 0;

  document.getElementById("progress").style.width = "0%";
  document.getElementById("percentage").innerText = "0%";
  document.getElementById("status").innerText = "Waiting...";
}
