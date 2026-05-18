// Kütüphaneler ve CSS dosyaları [cite: 979, 981, 1035]
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const datetimePicker = document.querySelector('#datetime-picker');
const startBtn = document.querySelector('button[data-start]');
const daysEl = document.querySelector('[data-days]');
const hoursEl = document.querySelector('[data-hours]');
const minutesEl = document.querySelector('[data-minutes]');
const secondsEl = document.querySelector('[data-seconds]');

let userSelectedDate = null;
let timerInterval = null;

// Takvim ayarları [cite: 986, 987, 988, 989, 990]
const options = {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose(selectedDates) {
    const selectedDate = selectedDates[0];
    
    // Geçmiş tarih seçilirse hata ver ve butonu kapat [cite: 999, 1040]
    if (selectedDate <= new Date()) {
      startBtn.disabled = true;
      iziToast.error({
        title: 'Hata',
        message: 'Please choose a date in the future',
        position: 'topRight',
      });
    } else {
      // Gelecek tarih seçilirse butonu aç [cite: 1041]
      startBtn.disabled = false;
      userSelectedDate = selectedDate;
    }
  },
};

// Takvimi başlat [cite: 982]
flatpickr(datetimePicker, options);

// Milisaniyeyi gün, saat, dakika ve saniyeye çeviren hazır fonksiyon [cite: 1011, 1025]
function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor(((ms % day) % hour) / minute);
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}

// Zaman değerlerinin başına 0 ekleme (Örn: 4 yerine 04) [cite: 1032, 1033]
function addLeadingZero(value) {
  return String(value).padStart(2, '0');
}

// Arayüzü güncelleyen fonksiyon
function updateTimerDisplay({ days, hours, minutes, seconds }) {
  daysEl.textContent = addLeadingZero(days);
  hoursEl.textContent = addLeadingZero(hours);
  minutesEl.textContent = addLeadingZero(minutes);
  secondsEl.textContent = addLeadingZero(seconds);
}

// Start butonuna tıklandığında çalışacak işlem [cite: 1003, 1042]
startBtn.addEventListener('click', () => {
  // Butonu ve input'u pasifleştir [cite: 1042]
  startBtn.disabled = true;
  datetimePicker.disabled = true;

  timerInterval = setInterval(() => {
    const currentTime = new Date();
    const msDifference = userSelectedDate - currentTime;

    // Süre bittiğinde sayacı durdur [cite: 1008, 1044]
    if (msDifference <= 0) {
      clearInterval(timerInterval);
      updateTimerDisplay({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    const timeComponents = convertMs(msDifference);
    updateTimerDisplay(timeComponents); // Arayüzü güncelle [cite: 1043]
  }, 1000);
});