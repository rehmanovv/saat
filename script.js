const hourEl = document.querySelector('.hour');
const minuteEl = document.querySelector('.minute');
const secondEl = document.querySelector('.second');
const timeEl = document.querySelector('.time');
const dateEl = document.querySelector('.date');
const toggle = document.querySelector('.toggle');

const days = ["Bazar", "B.e", "Ç.a", "Ç", "C.a", "C", "Ş"];
const months = ["Yan", "Fev", "Mar", "Apr", "May", "İyn", "İyl", "Avq", "Sen", "Okt", "Noy", "Dek"];

toggle.addEventListener('click', (e) => {
  document.body.classList.toggle('dark');
  toggle.textContent = document.body.classList.contains('dark') ? 'Light mode' : 'Dark mode';
});

function setTime() {
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDay();
  const date = now.getDate();
  const hours = now.getHours();
  const hoursForClock = hours % 12;
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  const hourDeg = scale(hoursForClock + minutes / 60, 0, 12, 0, 360);
  const minuteDeg = scale(minutes, 0, 60, 0, 360);
  const secondDeg = scale(seconds, 0, 60, 0, 360);

  hourEl.style.transform = `translate(-50%, -100%) rotate(${hourDeg}deg)`;
  minuteEl.style.transform = `translate(-50%, -100%) rotate(${minuteDeg}deg)`;
  secondEl.style.transform = `translate(-50%, -100%) rotate(${secondDeg}deg)`;

  timeEl.innerHTML = `${padZero(hours)}:${padZero(minutes)}`;
  dateEl.innerHTML = `${days[day]}, ${date} ${months[month]}`;
}

function padZero(num) {
  return num < 10 ? `0${num}` : num;
}

function scale(num, in_min, in_max, out_min, out_max) {
  return ((num - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
}

setInterval(setTime, 1000);
setTime();