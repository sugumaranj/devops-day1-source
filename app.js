document.addEventListener('DOMContentLoaded', () => {
  // Real-time Clock
  const timeDisplay = document.getElementById('time-display');
  function updateTime() {
    const now = new Date();
    timeDisplay.textContent = now.toLocaleTimeString();
  }
  updateTime();
  setInterval(updateTime, 1000);

  // Counter Button Logic
  let count = 0;
  const countBtn = document.getElementById('counter-btn');
  const countSpan = document.getElementById('count');

  countBtn.addEventListener('click', () => {
    count++;
    countSpan.textContent = count;
  });
});
