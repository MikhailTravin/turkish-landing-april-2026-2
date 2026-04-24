// Подключение функционала "Чертогов Фрилансера"
import { isMobile } from "./functions.js";
// Подключение списка активных модулей
import { flsModules } from "./modules.js";


//VIDEO

const myVideo = document.getElementById("video");

myVideo.addEventListener('click', function () {
	if (myVideo.paused) {
		myVideo.play();
	} else {
		myVideo.pause();
	}
});

//TIMER//

document.addEventListener('DOMContentLoaded', () => {
	// Класс для создания таймера
	class CountdownTimer {
		constructor(element, targetDate) {
			this.element = element;
			this.targetDate = new Date(targetDate);

			this.daysVal = element.querySelector('.time-count__days .time-count__val');
			this.hoursVal = element.querySelector('.time-count__hours .time-count__val');
			this.minutesVal = element.querySelector('.time-count__minutes .time-count__val');

			this.update();
			this.interval = setInterval(() => this.update(), 1000);
		}

		normalize(n) {
			return n <= 9 ? `0${n}` : n;
		}

		update() {
			const now = new Date();
			let leftUntil = this.targetDate - now;

			// Если время истекло
			if (leftUntil <= 0) {
				clearInterval(this.interval);
				this.daysVal.textContent = '00';
				this.hoursVal.textContent = '00';
				this.minutesVal.textContent = '00';
				return;
			}

			const days = this.normalize(Math.floor(leftUntil / 1000 / 60 / 60 / 24));
			const hours = this.normalize(Math.floor(leftUntil / 1000 / 60 / 60) % 24);
			const minutes = this.normalize(Math.floor(leftUntil / 1000 / 60) % 60);

			this.daysVal.innerHTML = days.toString().replace(/\d/gi, (d) => `<span>${d}</span>`);
			this.hoursVal.innerHTML = hours.toString().replace(/\d/gi, (d) => `<span>${d}</span>`);
			this.minutesVal.innerHTML = minutes.toString().replace(/\d/gi, (d) => `<span>${d}</span>`);
		}
	}

	// Инициализация всех таймеров на странице
	document.querySelectorAll('.time-count').forEach(timerElement => {
		const targetDate = timerElement.getAttribute('data-target-date');
		if (targetDate) {
			new CountdownTimer(timerElement, targetDate);
		}
	});
});