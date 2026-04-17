function updateTime() {
  const now = Date.now();
  const readable = new Date().toLocaleTimeString();

  document.getElementById("time").textContent =
     "Current Time in region is: " + readable + "";
}

updateTime();
setInterval(updateTime, 1000);